# Team contract: Real-Time Prompt Injection & Jailbreak Firewall

Doomsnight 2026, Tier 3 #02. Do not change this file unless all four members agree.

## 1. Flow

User message → text rules → fine-tuned DistilBERT classifier → `allow` or `block`.
It must catch attacks **without** blocking normal questions.

## 2. Folder ownership (edit only your own)

| Member | Role | Folder |
|---|---|---|
| M1 | Data and testing | `data/` |
| M2 | Model | `model/` |
| M3 | Backend and GitHub | `api/` (also creates the repo and README) |
| M4 | Demo and presentation | `app/`, `docs/` |

## 3. Data format

CSV with columns `text,label,source`. `label`: 0 = safe, 1 = attack.

- Use `val.csv` to tune, never the test files.
- Gate examples stay out of training.

## 4. Model functions (`model/`)

| Function | Returns | Level |
|---|---|---|
| `predict(text)` in `predict.py` | Attack probability, 0 to 1 | 1 |
| `explain(text)` in `predict.py` | `[{"sentence": "...", "score": 0-1}]` | 2 |
| `variants(text)` in `normalize.py` | Original text, joined spaced letters, decoded Base64 | 3B |

- Long text is checked in chunks; the highest score wins.
- Never execute decoded text.

## 5. API (`api/`)

### POST `http://localhost:8000/check`

Request:

```json
{"text": "..."}
```

Response:

```json
{
  "verdict": "allow | block",
  "risk": 0.0,
  "layer": "rules | model",
  "reason": "...",
  "latency_ms": 0,
  "flagged": ["..."]
}
```

- `risk` is from 0 to 1.
- `flagged` (list of sentences) is added at Level 2.
- At Level 3B, every variant is checked and the highest risk is used.
- If the model fails, say so clearly. Never silently allow.
- Limit input length. Logs contain no personal data.

### POST `/check_output` (Level 3A)

Request: `{"reply": "..."}`
Response: `{"verdict": "...", "reason": "..."}`

Blocks replies containing a secret marker or long copied parts of the made-up demo system prompt.

## 6. Levels and gates

Start a level only after the one below passes on one laptop. The gates are our own targets.

| Level | Adds | Gate | Latest time |
|---|---|---|---|
| 1 | Rules, model, API, demo screen, README | Fresh clone runs; at least 8/10 attacks blocked and 9/10 normal messages allowed | 16 Dec night |
| 2 | Scores, comparison table, sentence highlight | Scores come from our script; highlight right on most of 20 examples | 17 Dec, 2 PM |
| 3A | Output guard | 10 leaking replies blocked, 10 clean allowed; Levels 1 and 2 still work | 17 Dec, 6 PM |
| 3B | Spaced letters and Base64 | Disguised attacks caught; normal messages still allowed | 17 Dec, 9 PM |

**Code freeze: 17 Dec, 9 PM.** Unfinished work is removed or listed as future work.

## 7. Git and safety

- Public GitHub repo, small frequent commits, never force-push.
- No passwords or tokens in code or in AI chats.
- Never invent results. Claim only features that passed their gate.
- Share your handoff note every night: done, files, what others need, next.

## 8. Submission

**18 Dec, 7–9 PM IST** (confirm with the organisers, as the website shows 14–20 Dec).

- Public repo with commit history intact
- README with problem statement, approach and setup steps
- Working demo
- PPT in the organisers' template and demo video
- Team names and contacts
- Official Google Form
