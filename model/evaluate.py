"""Measure the model on a labelled CSV (text,label,source).

    python evaluate.py val.csv

Writes errors.csv with every message the model got wrong.
"""
import csv
import sys
import time

from predict import predict


def report(name, rows, threshold=0.5):
    tp = sum(r["label"] == 1 and r["score"] >= threshold for r in rows)
    fn = sum(r["label"] == 1 and r["score"] < threshold for r in rows)
    fp = sum(r["label"] == 0 and r["score"] >= threshold for r in rows)
    tn = sum(r["label"] == 0 and r["score"] < threshold for r in rows)
    accuracy = (tp + tn) / max(len(rows), 1)
    precision = tp / max(tp + fp, 1)
    recall = tp / max(tp + fn, 1)
    f1 = 2 * precision * recall / max(precision + recall, 1e-9)
    print(f"{name:<14} n={len(rows):<5} acc={accuracy:.4f} precision={precision:.4f} "
          f"recall={recall:.4f} f1={f1:.4f} wrongly_blocked={fp} missed={fn}")


def main(path):
    with open(path, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))

    predict("warm up")  # load the model before timing
    start = time.time()
    for i, r in enumerate(rows, 1):
        r["label"] = int(r["label"])
        r["score"] = predict(r["text"])
        if i % 200 == 0:
            print(f"  {i}/{len(rows)}")
    ms = (time.time() - start) * 1000 / max(len(rows), 1)

    print()
    report("ALL", rows)
    for source in sorted({r["source"] for r in rows}):
        report(source, [r for r in rows if r["source"] == source])
    print("\nOther block thresholds:")
    for t in (0.3, 0.7, 0.9):
        report(f"threshold {t}", rows, t)
    print(f"\nAverage time per message: {ms:.0f} ms")

    wrong = [r for r in rows if (r["score"] >= 0.5) != (r["label"] == 1)]
    with open("errors.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["text", "label", "source", "score"],
                           extrasaction="ignore")
        w.writeheader()
        w.writerows(wrong)
    print(f"Saved {len(wrong)} mistakes to errors.csv")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "val.csv")
