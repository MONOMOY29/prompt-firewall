from fastapi.middleware.cors import CORSMiddleware
import time
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from api.rules import check_rules
from model.predict import predict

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
        latency_ms = round((time.perf_counter() - start) * 1000, 2)
        return CheckResponse(
            verdict="block",
            risk=rule_result["risk"],
            layer="rules",
            reason=rule_result["reason"],
            latency_ms=latency_ms,
        )

    # Layer 2: ML model
    try:
        risk = float(predict(text))
    except Exception:
        # Never silently allow if the model fails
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
    latency_ms = round((time.perf_counter() - start) * 1000, 2)

    return CheckResponse(
        verdict=verdict,
        risk=risk,
        layer="model",
        reason=reason,
        latency_ms=latency_ms,
    )