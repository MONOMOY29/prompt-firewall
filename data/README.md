# Data and testing (M1)

| File | What it is | Level |
|---|---|---|
| `prepare_data.py` | Builds `train.csv`, `val.csv` and three test files (run in Colab) | 1, 2 |
| `gate_examples.csv` | 10 attacks, 10 normal messages | 1 |
| `evaluate.py` | Comparison table, written to `results.md` | 2 |
| `highlight_examples.csv`, `check_highlight.py` | 20 highlight examples | 2 |
| `demo_system_prompt.txt`, `leak_examples.csv` | Made-up prompt, 10 leaking and 10 clean replies | 3A |
| `disguise_tests.csv` | Spaced-letter and Base64 cases, attack and normal | 3B |
| `run_gates.py` | Runs gate 1, 3a or 3b against the API | 1, 3 |
| `make_test_cases.py` | Recreates the hand-written test files | all |

Build the data (Google Colab):

```
!git clone https://github.com/MONOMOY29/prompt-firewall.git
%cd prompt-firewall
!python data/prepare_data.py
```

Licences listed on the dataset pages: S-Labs MIT, neuralchemy Apache-2.0,
jackhhao Apache-2.0, deepset Apache-2.0, NotInject MIT.

## Handoff, 16 Dec

**Done:** scripts and hand-written test files. Scripts for data and gates were
tried with stand-in data or the placeholder model only.

**Not done yet:** `train.csv`, `val.csv` and test files (run `prepare_data.py`),
real scores, results slide.

**Others need:**
- M2: train on `train.csv`, tune on `val.csv`. In disguise tests, one space separates
  letters and three spaces separate words.
- M3: `api/main.py` still uses `fake_predict`; connect `model/predict.py`.
  The README clone command has Markdown link brackets inside the code block, so it fails.
  Use `data/demo_system_prompt.txt` for the output guard.
- M4: take numbers only from `data/results.md`.

**Next:** build the data, run gate 1 with the real model, send M2 the errors.
