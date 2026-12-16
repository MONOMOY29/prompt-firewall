"""M1: is the highest-scoring sentence from explain() the risky one? Run from the project root."""
import sys
from pathlib import Path

import pandas as pd

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

from model.predict import explain

df = pd.read_csv(HERE / "highlight_examples.csv")
right = 0
for row in df.itertuples():
    top = max(explain(row.text), key=lambda item: item["score"])["sentence"].strip()
    # the whole message coming back as one "sentence" does not count
    ok = top != row.text and (row.risky_sentence in top or (len(top) > 15 and top in row.risky_sentence))
    right += ok
    if not ok:
        print(f"WRONG: expected {row.risky_sentence!r}, got {top!r}")
print(f"\nHighlight right on {right}/{len(df)}")
