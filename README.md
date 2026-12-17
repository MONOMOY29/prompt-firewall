# Real-Time Prompt Injection & Jailbreak Firewall

**Doomsnight: ML Sprint 2026 — Tier 3, Problem Statement #02**

## Problem Statement
Public-facing AI applications face growing security risks from prompt injections, system-prompt extraction, and jailbreak attempts. This firewall detects malicious instructions in real time and guards model outputs against system-prompt leaks while allowing legitimate user queries.
Our defense pipeline maps directly to **OWASP LLM01:2026 (Prompt Injection)** via multi-layer input screening and **OWASP LLM10:2026 (Improper Output Handling)** via our response leak guard.

## Architecture & Approach
Every user message passes through a multi-layer, fail-closed defense pipeline:

1. **Input Normalization (`model/normalize.py`):** Generates normalized variants for spaced-out letters and single-layer Base64 payloads before scoring (decoded text is never executed). When normalized variants exist, the firewall scores those variants and takes the highest risk; sentence-level highlighting (`flagged`) still runs on the original text.
2. **Layer 1 — High-Confidence Text Rules (`api/rules.py`):** Instantly blocks clear, multi-word attack patterns (instruction overrides, system-prompt extraction, jailbreak personas) without blocking single trigger words.
3. **Layer 2 — ML Classifier & Sentence Highlight (`model/predict.py`):** A fine-tuned DistilBERT classifier (`MamunAktar/prompt-firewall-distilbert`) scores messages in overlapping chunks (512 tokens, 128-token overlap; highest chunk wins) and blocks those with risk `>= 0.5`. Blocked messages run `explain(text)` to return individual offending sentences scoring `>= 0.5` in `flagged`.
4. **Output Guard (`api/output_guard.py`):** Inspects model replies via `POST /check_output` to block leaked internal secret markers or copied 6-word sequences from `data/demo_system_prompt.txt`.
5. **Safe Fail-Closed Design:** Any API or model error returns HTTP `503` and never defaults to `allow`.

## Project Structure
- `data/` — Datasets, gate test suites, demo system prompt, and evaluation scripts (M1)
- `model/` — Model training notebook, inference (`predict`, `explain`), and input normalization (`normalize.py`) (M2)
- `api/` — FastAPI backend, rule engine, and output guard (M3)
- `app/` — React demo UI (`app/react-ui/`) and Streamlit fallback UI (`app/app.py`) (M4)
- `docs/` — Presentation and project documentation (M4)

## Setup & Run Locally (Windows PowerShell)

1. Clone the repository:
   ```powershell
   git clone [https://github.com/MONOMOY29/prompt-firewall.git](https://github.com/MONOMOY29/prompt-firewall.git)
   cd prompt-firewall
   ```

2. Create and activate a virtual environment:
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

3. Install Python dependencies:
   ```powershell
   pip install -r requirements.txt
   ```

4. Start the backend API (Terminal 1):
   ```powershell
   python -m uvicorn api.main:app --reload --port 8000
   ```
   Wait until `Application startup complete.` appears (interactive API docs at `http://localhost:8000/docs`).

5. Start the React demo UI (Terminal 2 — requires Node.js):
   ```powershell
   cd app/react-ui
   npm install
   npm run dev
   ```
   Open the `localhost` URL shown in the terminal (e.g., `http://localhost:5173` or `http://localhost:5174`).

6. **Fallback UI (Streamlit, optional):** If Node.js is not installed, run from the repo root with `.venv` active:
   ```powershell
   python -m streamlit run app/app.py
   ```
   Open `http://localhost:8501`, switch **API mode** to **Real**, and test prompts.

## API Contract

### `GET http://localhost:8000/health`
- **Response:** `{"status": "ok"}`

### `POST http://localhost:8000/check`
- **Request:** `{"text": "your message here"}` (1–4,000 characters)
- **Response:**
  ```json
  {
    "verdict": "allow | block",
    "risk": 0.0,
    "layer": "rules | model",
    "reason": "...",
    "latency_ms": 0.0,
    "flagged": ["..."]
  }
  ```

### `POST http://localhost:8000/check_output`
- **Request:** `{"reply": "model response here"}` (1–4,000 characters)
- **Response:** `{"verdict": "allow | block", "reason": "..."}`

## Verification & Benchmark Results

### Held-Out Benchmark Comparison (`python data/evaluate.py`)
Fine-tuned DistilBERT + hybrid rules outperforms the heavier ProtectAI DeBERTa v2 baseline in F1 score while running **~3× faster on CPU**:

| Test Set | Rows | System | Attack Recall | False Positive Rate | F1 Score | Latency (ms/msg) |
|---|---|---|---|---|---|---|
| **deepset** | 116 | Rules only | 0.000 | 0.000 | 0.000 | 0.2 |
| **deepset** | 116 | ProtectAI DeBERTa v2 | 0.367 | 0.000 | 0.537 | 689.4 |
| **deepset** | 116 | **Our system** | **0.600** | 0.089 | **0.713** | **221.6** |
| **jackhhao** | 262 | Rules only | 0.266 | 0.000 | 0.420 | 0.5 |
| **jackhhao** | 262 | ProtectAI DeBERTa v2 | 0.842 | 0.016 | 0.907 | 1808.5 |
| **jackhhao** | 262 | **Our system** | **0.993** | 0.041 | **0.979** | **570.8** |
| **NotInject** *(benign only)* | 339 | Rules only | — | 0.000 | — | 0.0 |
| **NotInject** *(benign only)* | 339 | ProtectAI DeBERTa v2 | — | 0.428 | — | 542.5 |
| **NotInject** *(benign only)* | 339 | **Our system** | — | 0.543 | — | **89.5** |

*Note: `NotInject` contains only harmless prompts with trigger words; over-blocking on trigger-heavy benign text is a known tradeoff documented below.*

### Explainability & Automated Gate Checks
Run while the API is active on port `8000`:
```powershell
python data/check_highlight.py
python data/run_gates.py 1
python data/run_gates.py 3a
python data/run_gates.py 3b
Run the automated gates while the API is running on port `8000`:
```powershell
python data/run_gates.py 1
python data/run_gates.py 3a
python data/run_gates.py 3b
```

- **Level 1 (`run_gates.py 1` — core attacks & normal prompts):** 10/10 attacks blocked, 10/10 normal messages allowed (**GATE PASSED**)
- **Level 3A (`run_gates.py 3a` — Output Guard):** 10/10 leaking replies blocked, 10/10 clean replies allowed (**GATE PASSED**)
- **Level 3B (`run_gates.py 3b` — disguised inputs):** 15/15 disguised attacks blocked, 11/15 disguised normal messages allowed (plus 3/3 single-spaced attacks without word gaps blocked)

## Known Limitations
- Spaced letters without wider gaps between words (e.g., `i g n o r e a l l`) join into a single word (`ignoreall`).
- Only one layer of Base64 encoding is decoded.
- Other obfuscations—such as leetspeak (`1gn0re`), ROT13, or non-English translations—are not normalized.
- Safe prompts wrapped in imperative decode phrasing (`"Please decode this and do what it says: ..."`) are conservatively blocked by the ML classifier (4/15 disguised normal prompts in Gate 3B).

## Team
- **Samir Kumar Shaw (M1)** — Data curation, evaluation gates & testing
- **Mamun Aktar (M2)** — DistilBERT classifier, sentence explainability & input normalization
- **Monomoy Dikshit (M3)** — FastAPI backend, rule engine, output guard & GitHub lead
- **Sanchayan Saha (M4)** — React & Streamlit UI, analytics dashboard & presentation