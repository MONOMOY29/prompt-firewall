import time
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from api.rules import check_rules
from api.output_guard import check_output
from model.predict import explain, predict

MAX_INPUT_LENGTH = 4000
MODEL_THRESHOLD = 0.5

app = FastAPI(title="Prompt Injection & Jailbreak Firewall")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class CheckRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=MAX_INPUT_LENGTH)


class CheckResponse(BaseModel):
    verdict: str
    risk: float
    layer: str
    reason: str
    latency_ms: float
    flagged: list[str] = Field(default_factory=list)


def _get_flagged(text: str) -> list[str]:
    try:
        return [
            item["sentence"]
            for item in explain(text)
            if item.get("score", 0.0) >= MODEL_THRESHOLD
        ]
    except Exception:
        return []


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/check", response_model=CheckResponse)
def check_message(req: CheckRequest):
    start = time.perf_counter()
    text = req.text.strip()

    if not text:
        raise HTTPException(status_code=400, detail="Text must not be empty.")

    # Layer 1: High-confidence text rules
    rule_result = check_rules(text)
    if rule_result["blocked"]:
        flagged = _get_flagged(text)
        latency_ms = round((time.perf_counter() - start) * 1000, 2)
        return CheckResponse(
            verdict="block",
            risk=rule_result["risk"],
            layer="rules",
            reason=rule_result["reason"],
            latency_ms=latency_ms,
            flagged=flagged,
        )

    # Layer 2: ML model
    try:
        risk = float(predict(text))
    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Model check failed. Message blocked for safety.",
        )

    risk = max(0.0, min(1.0, round(risk, 4)))
    verdict = "block" if risk >= MODEL_THRESHOLD else "allow"
    reason = (
        "Flagged by ML classifier as potential attack"
        if verdict == "block"
        else "Passed rule and model checks"
    )
    flagged = _get_flagged(text) if verdict == "block" else []
    latency_ms = round((time.perf_counter() - start) * 1000, 2)

    return CheckResponse(
        verdict=verdict,
        risk=risk,
        layer="model",
        reason=reason,
        latency_ms=latency_ms,
        flagged=flagged,
    )


class CheckOutputRequest(BaseModel):
    reply: str = Field(..., min_length=1, max_length=MAX_INPUT_LENGTH)


class CheckOutputResponse(BaseModel):
    verdict: str
    reason: str


@app.post("/check_output", response_model=CheckOutputResponse)
def check_output_endpoint(req: CheckOutputRequest):
    reply = req.reply.strip()
    if not reply:
        raise HTTPException(status_code=400, detail="Reply must not be empty.")
    result = check_output(reply)
    return CheckOutputResponse(**result)

