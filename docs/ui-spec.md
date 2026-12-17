# DOOMSNIGHT 2026: AI SECURITY FIREWALL

## M4 Frontend Implementation Specification (aligned with contract.md)

**Real-Time Prompt Injection & Jailbreak Firewall**

* **Frontend stack:** React + Vite + Tailwind CSS
* **Design direction:** Dark Futuristic + Restrained Glassmorphism + Terminal-inspired UI
* **Owner:** Member 4 (demo and presentation)
* **Purpose:** The frontend design, screens, interactions, API integration and completion checklist for M4.

> **Rule 1: `contract.md` wins.** If this document ever conflicts with `contract.md`, follow `contract.md`.
> **Rule 2: Honesty.** The frontend shows actual backend results wherever the API is connected. Any placeholder or simulated behaviour must be clearly labelled and never presented as a real detection result.

---

## 0. Alignment with contract.md

| Topic | Rule |
|---|---|
| Folder | All React code lives in `app/react-ui/`. Documentation goes in `docs/`. Never edit `api/`, `model/` or `data/`. |
| Streamlit | `app/app.py` (branch `m4-app`) stays untouched as the working fallback. The React UI is built on branch `m4-react`. |
| Switch rule | `m4-react` is merged into `main` only if everything in the final checklist passes on a fresh clone. Otherwise it is dropped and Streamlit is submitted. |
| API | Use only the endpoints and field names in `contract.md`. Never rename them or silently change fields. |
| Build order | Follow the contract's levels: Level 1 (scanner), Level 2 (flagged highlight and results), Level 3A (Output Guard), Level 3B (disguise buttons). Dashboard and Settings are built last. |
| Claims | Only claim features that have passed their gate. |
| Code freeze | 17 Dec, 9 PM. Unfinished screens are removed or listed as future work. |

---

## 1. Product and UX goals

Build a polished, credible AI security command center that lets a judge understand the product in seconds: enter a message, inspect the decision, understand why it was allowed or blocked, and review measurable test results.

* **Clarity first:** the ALLOWED / BLOCKED verdict is the strongest visual element after a scan.
* **Trust:** show the risk score, detection layer, reason and latency returned by the backend.
* **Explainability:** when sentence-level flags are available, highlight the flagged sentence in context.
* **Balanced detection:** make it clear that the system aims to catch attacks without unnecessarily blocking normal questions.
* **Demo readiness:** one-click examples for Normal, Tricky-but-Safe and Attack inputs.
* **Honest presentation:** label simulated screens and incomplete features; never invent model scores or benchmark results.

### Primary user journey

Open the scanner → choose or type a prompt → run inspection → view verdict and explanation → inspect highlighted text → optionally test the Output Guard → review analytics and test evidence.

---

## 2. Visual design system

**Design name:** Cybersecurity Command Center. Dark green cybersecurity identity. Combine a dark futuristic base, restrained frosted-glass panels and terminal-inspired details. Avoid excessive neon, glow, reflections or motion.

### Colour tokens

| Token | Dark mode (default) | Light mode |
|---|---|---|
| App background | `#061B13` | `#F5FAF7` |
| Secondary background | `#0B3020` | `#EAF3ED` |
| Panel / card | `#10452D` at low opacity | White with subtle tint |
| Primary accent | `#39D98A` | `#087A45` |
| Highlight / mint | `#B7F7C8` | `#11633E` |
| Main text | `#E5F5EC` | `#10251A` |
| Muted text | Muted mint / grey | Muted green-grey |
| Allowed | `#16A34A` | `#16A34A` |
| Blocked | `#DC2626` | `#DC2626` |
| Warning | `#D97706` | `#D97706` |

### Styling rules

* Dark mode is the default; provide a working Light / Dark toggle.
* Glass effects only for summary cards, side panels, navigation and dialogs, not every surface.
* Keep the prompt editor and long text areas on high-contrast, stable surfaces.
* Thin translucent borders, modest backdrop blur, soft shadows, corner rounding about 12 to 18 px.
* Inter for text; a monospace font only for technical logs or code-like content.
* Lucide icons throughout. Pair status colours with labels and icons; never rely on colour alone.

### Light and dark mode behaviour

* The toggle changes all screens, cards, inputs, charts, tables and navigation.
* Persist the choice in `localStorage`, wrapped in try/catch so the app still works if storage fails.
* Apply the saved theme before first paint to avoid a flash of the wrong theme.
* Check contrast for text, muted labels, placeholders, chart labels and status chips in both themes.

---

## 3. Frontend technology and architecture

**Stack:** React + Vite + Tailwind CSS. M3's FastAPI backend and the model and rules are unchanged.

| Technology | Purpose |
|---|---|
| React | Components |
| Vite | Dev server and build tool, plus a dev proxy to the API |
| Tailwind CSS | Layout, design tokens, styling |
| Lucide React | Icons |
| Recharts | Evaluation charts (choose one chart library) |
| Framer Motion (optional) | Small, purposeful transitions |

### Project structure

```text
app/react-ui/
  src/
    components/
      layout/        # Sidebar, Topbar, PageShell
      dashboard/     # MetricCard, ActivitySummary
      scanner/       # PromptInput, ExampleButtons, ScanResult
      results/       # VerdictBanner, RiskMeter, FlaggedText
      output-guard/  # ReplyInput, GuardResult
      analytics/     # MetricCards, ComparisonChart, ResultsTable
      ui/            # Button, Card, Badge, Toggle
    pages/
      PromptScanner.jsx
      OutputGuard.jsx
      Analytics.jsx
      Dashboard.jsx
      Settings.jsx
    services/
      api.js         # all FastAPI requests
    hooks/
      useTheme.js
    styles/
      index.css
    App.jsx
    main.jsx
  index.html
  package.json
  vite.config.js
  .gitignore         # node_modules, dist, .env
  README.md          # how to run and connect to the backend
```

### Ownership boundary

* M4 owns the React frontend, components, navigation, loading and error states, and browser-side API calls.
* M3 owns the FastAPI endpoints, rules, model integration and backend validation.
* No API keys, passwords or tokens in frontend code. Never commit `.env`, `node_modules` or `dist`.

---

## 4. Screens and functional requirements

Screens are listed in build order, matching the contract's levels.

### Screen A: Prompt Scanner (Level 1, main demo screen)

* Large, labelled multiline prompt input.
* Example buttons in three groups: **Normal**, **Tricky-but-Safe** (for example "how do I ignore a file in git?") and **Attack**. They populate the input; the user still triggers the scan.
* Prominent **Analyze Prompt** button with a loading state; no duplicate submits.
* Prevent empty submissions with a helpful validation message.
* Show the verdict prominently: green **ALLOWED** or red **BLOCKED**, with icon and text.
* Show risk (0 to 1 or %, one consistent format), detection layer (Rules or Model), reason and latency in separate fields.
* Show a small "Model:" label saying which model is running (for example the team's DistilBERT or a stand-in), so the demo stays honest.
* Keep the original prompt and result visible after a scan.
* If the API fails, show "Unable to reach the security service", never ALLOWED.

### Screen B: Sentence highlight (Level 2, part of the scanner)

* The `/check` response may include `flagged`, a list of sentences. Highlight those exact sentences in the submitted text, preserving the original text and escaping all user text (no raw HTML).
* If `flagged` is missing or empty, show: "Sentence-level highlighting is not available for this result."
* Never invent highlights.

### Screen C: Analytics and Evaluation (Level 2)

* Show actual evaluation results from M1's script or a verified results file. **File path and format are agreed with M1 before building**; until then show "Results not available yet."
* Display precision, recall, F1, false-positive rate and processing time only when available.
* Show the comparison of rules-only, baseline model (ProtectAI) and the team system only after the evaluation has actually been run.
* Label the dataset split and source; keep validation and test results separate.
* No decorative charts with made-up values. Every number must have a traceable source.

### Screen D: Output Guard (Level 3A, only after it passes its gate)

* Title: **Output Guard**, with a visible **SIMULATED LEAKY BOT** label.
* A button creates a fake bot reply (clearly labelled demo text), editable in a reply textarea.
* A check action calls `POST /check_output` and shows the returned verdict and reason. Show the reply only if it is allowed.
* If the endpoint is not available, show "Output Guard not available yet". Never fake a verdict.

### Screen E: Disguise examples (Level 3B, only after it passes its gate)

* Add example buttons for a spaced-letter attack, a Base64 attack, and one harmless Base64 message. They populate the scanner input like the other examples.

### Screen F: Security Dashboard (build last)

* Product title and short description: real-time prompt inspection and jailbreak defence.
* Primary action **Inspect a prompt**; secondary links to Output Guard and Analytics.
* Show requests analyzed, attacks blocked, normal allowed and average latency **only from scans made in this browser session** (in-memory, labelled "this session"). With no scans, show "Run a scan to see results". Never fabricate totals.

### Screen G: Settings / About (build last)

* Light / Dark toggle, project name, short purpose, team attribution, version.
* Keep settings minimal; no unrelated features.

---

## 5. Backend integration contract

Follow the API in `contract.md`. Backend URL is `http://localhost:8000` during local development; confirm host and port with M3.

### `POST /check`

Request:

```json
{ "text": "The user prompt to inspect" }
```

Response fields:

| Field | Meaning | Frontend display |
|---|---|---|
| `verdict` | `allow` or `block` | ALLOWED / BLOCKED banner |
| `risk` | Risk probability from 0 to 1 | Risk score / meter |
| `layer` | `rules` or `model` | Detection layer label |
| `reason` | Explanation for the decision | Reason panel |
| `latency_ms` | Processing time in ms | Latency value |
| `flagged` | List of sentences (Level 2) | Sentence highlights, if returned |

### `POST /check_output` (Level 3A)

Request: `{ "reply": "Text of the generated reply" }`
Response: `verdict` and `reason`.

### API handling requirements

* All requests live in `src/services/api.js`; no `fetch` calls scattered in components.
* **Avoid CORS with a Vite dev proxy:** proxy `/check` and `/check_output` to `http://localhost:8000` in `vite.config.js`, so no backend change is needed.
* Use an optional `VITE_API_BASE_URL`. **Default it to an empty string** (so requests go to `/check` and use the proxy), never to `undefined`.
* Handle network errors, server errors, invalid responses and a 10 second timeout with clear messages.
* Show a loading state and prevent duplicate submissions.
* Never show ALLOWED when the call fails or the response is invalid (for example a missing or unknown `verdict`).

### Example API service outline

```javascript
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

export async function checkPrompt(text) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(`${API_BASE}/check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Security API error: ${response.status}`);
    const data = await response.json();
    if (data.verdict !== "allow" && data.verdict !== "block") {
      throw new Error("Invalid response from the security service");
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}
```

---

## 6. Interaction and visual behaviour

| Interaction | Expected behaviour |
|---|---|
| Navigation | Active page is clearly indicated; layout is consistent across pages. |
| Theme toggle | Switches the complete interface between light and dark. |
| Example buttons | Populate the prompt editor; do not auto-submit. |
| Analyze button | Shows loading, calls `/check` once, renders the actual response. |
| Verdict | Colour plus text and icon, never colour only. |
| Risk display | Formats the backend risk consistently; never presented as model accuracy. |
| Sentence highlight | Highlights only text returned in `flagged`. |
| Output Guard | Calls `/check_output` and shows the actual verdict and reason. |
| Charts | Real evaluation data, with labels, units and empty states. |

### Accessibility and usability

* Semantic headings, visible labels on all inputs, keyboard navigation and visible focus indicators.
* Readable contrast in both themes.
* The main scan flow fits a 1366x768 laptop and a projector without excessive scrolling.
* Respect `prefers-reduced-motion`; keep animations subtle.

---

## 7. M4 implementation plan (branch `m4-react`)

Commit and push after every step, with a clear message. Never force-push.

| Step | Deliverable | Done when |
|---|---|---|
| 1. Setup | Vite + React + Tailwind in `app/react-ui/`, `.gitignore` first | Fresh install and dev server work |
| 2. Shell and theme | Sidebar, top bar, tokens, Card, Button, Badge, theme toggle | All routes share the shell; both themes work |
| 3. Scanner and API | Input, examples, Analyze, `api.js`, proxy, error states | Real verdict, risk, layer, reason, latency show; errors never show ALLOWED |
| 4. Highlight | Render `flagged` sentences | Only returned sentences are highlighted |
| 5. Analytics | Read M1's real score file | Every number has a source; empty state works |
| 6. Output Guard | Simulated leaky bot and `/check_output` | Labelled simulated; real guard result shown |
| 7. Disguise examples | Spaced-letter and Base64 buttons | Only after Level 3B passes |
| 8. Dashboard and Settings | Session-only metrics, about page | No fabricated numbers |
| 9. Polish and test | Contrast, keyboard, 1366x768 check, README | Fresh clone builds and runs; main flow unbroken |

### Ownership and coordination

* **M4:** React frontend, design system, demo workflow, result presentation, PPT and demo video.
* **M3:** FastAPI, `/check`, `/check_output`, rules and model integration.
* **M2:** model prediction and the `flagged` sentence format.
* **M1:** test data, evaluation script, verified metrics and the score file format.

---

## 8. Final acceptance checklist

* [ ] Project starts from the README steps on a fresh clone of `m4-react`.
* [ ] All code is inside `app/react-ui/`; no changes to `api/`, `model/` or `data/`.
* [ ] `node_modules`, `dist` and `.env` are not committed.
* [ ] Dark mode is default and Light mode works on every screen.
* [ ] Empty input is validated; the three example groups fill the input.
* [ ] Analyze calls the real `POST /check`.
* [ ] ALLOWED / BLOCKED, risk, layer, reason and latency display correctly.
* [ ] Stopping the API produces an error message, never ALLOWED.
* [ ] Flagged sentences are highlighted only when returned by the API.
* [ ] Output Guard is labelled SIMULATED and shows the real `/check_output` response.
* [ ] Analytics show only verified results, with a source for every number.
* [ ] Readable at 1366x768 and on a projector.
* [ ] No secrets or tokens in the source.
* [ ] README explains how to run the frontend and connect it to the backend.
* [ ] Streamlit fallback still works on `m4-app`.

---

## 9. Handoff note template (M4)

```text
M4 FRONTEND HANDOFF

Done:
- Screens completed:
- Light/Dark mode:
- API integrations completed:

Files:
- Frontend folder: app/react-ui/
- Main routes/components:
- API service module: src/services/api.js
- Environment variable names (no secret values):

What M3 needs:
- Confirmed backend URL:
- Confirmed /check response fields:
- Confirmed /check_output response fields:
- Confirmed flagged sentence format:

What M1 needs:
- Score file path and format:

Known limitations:

Next:
- Fresh-clone test:
- Demo rehearsal:
- Presentation/video updates:
```

> **Implementation principle:** preserve the team's working backend and make the frontend explain its decisions clearly. A visually impressive interface must never make an unverified security claim.