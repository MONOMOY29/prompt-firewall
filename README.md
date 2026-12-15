# Real-Time Prompt Injection & Jailbreak Firewall

**Doomsnight: ML Sprint 2026 — Tier 3, Problem Statement #02**

## Problem Statement
Public-facing AI applications face growing security risks from prompt injections, system-prompt extraction, and jailbreak attempts. This firewall detects malicious instructions in real time while allowing legitimate user queries without unnecessary blocking.

## Architecture & Approach
Every user message passes through a two-layer defense pipeline:
1. **Layer 1 — High-Confidence Text Rules (`api/rules.py`):** Instantly blocks clear, multi-word attack patterns (e.g., instruction overrides, system-prompt extraction, jailbreak personas) without blocking single suspicious words.
2. **Layer 2 — ML Classifier (`model/predict.py`):** A fine-tuned DistilBERT classifier scores messages that pass Layer 1 and blocks those above the risk threshold.

## Project Structure
- `data/` — Datasets, gate examples, and evaluation scripts (M1)
- `model/` — Model training notebook and inference code (M2)
- `api/` — FastAPI backend and rule engine (M3)
- `app/` — Streamlit demo interface (M4)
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

4. Start the backend API:
   ```powershell
   python -m uvicorn api.main:app --reload
   ```
   Open `http://localhost:8000/docs` to test `POST /check`.

## API Contract
- **Endpoint:** `POST http://localhost:8000/check`
- **Request:** `{"text": "your message here"}`
- **Response:** `{"verdict": "allow" | "block", "risk": 0.0, "layer": "rules" | "model", "reason": "...", "latency_ms": 0.0}`

## Results
*(To be added after Level 2 evaluation.)*

## Limitations
*(To be added before submission.)*

## Team
- **M1 (Data & Testing):** *(Add name)*
- **M2 (Model):** *(Add name)*
- **M3 (Backend & GitHub):** Monomoy Dikshit
- **M4 (Demo & Presentation):** *(Add name)*