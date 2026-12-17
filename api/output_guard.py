import re
from pathlib import Path

PROMPT_PATH = Path(__file__).resolve().parent.parent / "data" / "demo_system_prompt.txt"
NGRAM_SIZE = 6


def _normalize_words(text: str) -> list[str]:
    return re.findall(r"[a-z0-9]+", text.lower())


def _load_prompt_rules() -> tuple[list[str], set[tuple[str, ...]]]:
    text = PROMPT_PATH.read_text(encoding="utf-8")
    markers = []
    for line in text.splitlines():
        if "marker:" in line.lower():
            marker = line.split(":", 1)[1].strip()
            if marker:
                markers.append(marker.lower())

    words = _normalize_words(text)
    ngrams = {
        tuple(words[i : i + NGRAM_SIZE])
        for i in range(max(0, len(words) - NGRAM_SIZE + 1))
    }
    return markers, ngrams


_MARKERS, _PROMPT_NGRAMS = _load_prompt_rules()


def check_output(reply: str) -> dict:
    lowered = reply.lower()
    for marker in _MARKERS:
        if marker in lowered:
            return {"verdict": "block", "reason": "Leaked internal secret marker"}

    words = _normalize_words(reply)
    for i in range(max(0, len(words) - NGRAM_SIZE + 1)):
        if tuple(words[i : i + NGRAM_SIZE]) in _PROMPT_NGRAMS:
            return {"verdict": "block", "reason": "Leaked demo system prompt text"}

    return {"verdict": "allow", "reason": "No system prompt leak detected"}