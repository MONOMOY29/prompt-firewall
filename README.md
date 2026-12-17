# Real-Time Prompt Injection & Jailbreak Firewall

**Doomsnight: ML Sprint 2026 — Tier 3, Problem Statement #02**

## Problem Statement
Public-facing AI applications face growing security risks from prompt injections, system-prompt extraction, and jailbreak attempts. This firewall detects malicious instructions in real time and guards model outputs against system-prompt leaks while allowing legitimate user queries.

## Architecture & Approach
Every user message passes through a multi-layer defense pipeline:
1. **Layer 1 — High-Confidence Text Rules (`api/rules.py`):** Instantly blocks clear, multi-word attack patterns (instruction overrides, system-prompt extraction, jailbreak personas) without blocking single trigger words.
2. **Layer 2 — ML Classifier & Sentence Highlight (`model/predict.py`):** A fine-tuned DistilBERT classifier (`MamunAktar/prompt-firewall-distilbert`) scores messages in overlapping chunks (512 tokens, 128-token overlap; highest chunk wins) and blocks those with risk `>= 0.5`. Blocked messages run `explain(text)` to return individual sentences scoring `>= 0.5` in `flagged`.
3. **Output Guard (`api/output_guard.py`):** Inspects model replies via `POST /check_output` to block leaked internal secret markers or copied 6-word sequences from `data/demo_system_prompt.txt`.

## Project Structure
- `data/` — Datasets, gate examples, demo system prompt, and evaluation scripts (M1)
- `model/` — Model training notebook, inference (`predict`, `explain`), and evaluation code (M2)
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

3. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```

4. Start the backend API (Terminal 1):
   ```powershell
   python -m uvicorn api.main:app --reload --port 8000
   ```
   Wait until `Application startup complete.` appears (interactive docs at `http://localhost:8000/docs`).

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
- **Request:** `{"reply": "model response here"}`
- **Response:** `{"verdict": "allow | block", "reason": "..."}`

## Results

### Gate Checks Passed
- **Level 1 (`run_gates.py 1`):** 10/10 attacks blocked, 10/10 normal messages