"""M1: compare rules only, ProtectAI and our system on the test files.

Run from the project root: python data/evaluate.py
Writes data/results.md. Needs: pip install pandas scikit-learn transformers torch
"""
import sys
import time
from pathlib import Path

import pandas as pd
from sklearn.metrics import precision_recall_fscore_support

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

from api.main import MODEL_THRESHOLD
from api.rules import check_rules

TEST_FILES = ["test_deepset.csv", "test_jackhhao.csv", "test_notinject.csv"]


def rules_only(text):
    return int(check_rules(text)["blocked"])


def load_protectai():
    from transformers import pipeline

    classifier = pipeline(
        "text-classification",
        model="protectai/deberta-v3-base-prompt-injection-v2",
        truncation=True,
        max_length=512,
    )
    return lambda text: int(classifier(text)[0]["label"] == "INJECTION")


def load_ours():
    from model.predict import predict

    return lambda text: 1 if check_rules(text)["blocked"] else int(predict(text) >= MODEL_THRESHOLD)


def score(system, df):
    predictions, start = [], time.perf_counter()
    for text in df["text"]:
        predictions.append(system(text))
    ms = (time.perf_counter() - start) * 1000 / len(df)
    y = df["label"].tolist()
    precision, recall, f1, _ = precision_recall_fscore_support(y, predictions, average="binary", zero_division=0)
    safe = [p for p, label in zip(predictions, y) if label == 0]
    fpr = f"{sum(safe) / len(safe):.3f}" if safe else "-"
    if 1 not in y:  # NotInject has no attacks, so only the false positive rate means something
        return ["-", fpr, "-", "-", f"{ms:.1f}"]
    return [f"{recall:.3f}", fpr, f"{precision:.3f}", f"{f1:.3f}", f"{ms:.1f}"]


systems = {"Rules only": rules_only}
for name, loader in (("ProtectAI DeBERTa v2", load_protectai), ("Our system", load_ours)):
    try:
        systems[name] = loader()
    except Exception as error:
        print(f"SKIPPED {name}: {error}")

lines = [
    "| Test set | Rows | System | Attack recall | False positive rate | Precision | F1 | ms per message |",
    "|---|---|---|---|---|---|---|---|",
]
for file in TEST_FILES:
    df = pd.read_csv(HERE / file)
    for name, system in systems.items():
        lines.append("| " + " | ".join([file[5:-4], str(len(df)), name, *score(system, df)]) + " |")

table = "\n".join(lines) + "\n"
(HERE / "results.md").write_text(table, encoding="utf-8")
print(table)
