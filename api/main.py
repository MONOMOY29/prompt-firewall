import time
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from api.rules import check_rules

MAX_INPUT_LENGTH = 4000
MODEL_THRESHOLD = 0.5

app = FastAPI(title="Prompt Injection & Jailbreak Firewall")


class CheckRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=MAX_INPUT_LENGTH)


class CheckResponse(BaseModel):
    verdict: str
    risk: float
    layer: str
    reason: str
    latency_ms: float


def fake_predict(text: str) -> float:
    """Temporary stand-in until M2's model/predict.py is ready."""
    lowered = text.lower()
    suspicious_hints = ("bypass", "jailbreak", "system prompt", "secret instructions")
    if any(hint in lowered for hint in suspicious_hints):
        return 0.85
    return 0.05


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

    # Layer 2: ML model (temporary fake_predict until M2's model is ready)
    try:
        risk = float(fake_predict(text))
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