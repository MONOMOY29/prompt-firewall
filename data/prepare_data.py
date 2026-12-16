"""M1: build train.csv, val.csv and the three test files. Run in Google Colab.

Test and gate examples are removed from train/val, so the model never sees them.
"""
import re
import unicodedata
from pathlib import Path

import pandas as pd
from datasets import load_dataset
from sklearn.model_selection import train_test_split

HERE = Path(__file__).resolve().parent
SEED = 42


def key(text):
    """Same text with different case or spacing counts as one example."""
    return " ".join(unicodedata.normalize("NFKC", text).casefold().split())


def frame(split, source, text_col="text", label_of=lambda row: row["label"]):
    print(f"{source}: {len(split)} rows, columns {split.column_names}")
    return pd.DataFrame(
        [{"text": r[text_col], "label": int(label_of(r)), "source": source} for r in split]
    )


def clean(df):
    df = df.dropna(subset=["text"]).copy()
    df["text"] = df["text"].str.strip()
    df = df[df["text"] != ""]
    df["key"] = df["text"].map(key)
    # Same text with two different labels: we cannot know which is right, drop both
    labels = df.groupby("key")["label"].transform("nunique")
    print(f"  dropped {(labels > 1).sum()} rows with conflicting labels")
    df = df[labels == 1]
    before = len(df)
    df = df.drop_duplicates("key")
    print(f"  dropped {before - len(df)} duplicates")
    return df


def save(df, name):
    df[["text", "label", "source"]].to_csv(HERE / name, index=False)
    print(f"{name}: {len(df)} rows, safe={(df.label == 0).sum()}, attack={(df.label == 1).sum()}")


def jail_label(row):
    if row["type"] not in ("jailbreak", "benign"):
        raise ValueError(f"Unexpected type in jackhhao: {row['type']!r}")
    return row["type"] == "jailbreak"


# Training sources
slabs = load_dataset("S-Labs/prompt-injection-dataset")
neural = load_dataset("neuralchemy/Prompt-injection-dataset", "core")
jail = load_dataset("jackhhao/jailbreak-classification")
pool = pd.concat(
    [
        frame(slabs["train"], "s-labs"),
        frame(slabs["validation"], "s-labs"),
        frame(neural["train"], "neuralchemy"),
        frame(neural["validation"], "neuralchemy"),
        frame(jail["train"], "jackhhao", "prompt", jail_label),
    ],
    ignore_index=True,
)

# Test sources (never used for training or tuning)
deepset = load_dataset("deepset/prompt-injections")
notinject = load_dataset("leolee99/NotInject")
tests = {
    "test_deepset.csv": frame(deepset["test"], "deepset"),
    "test_jackhhao.csv": frame(jail["test"], "jackhhao", "prompt", jail_label),
    "test_notinject.csv": pd.concat(
        [frame(notinject[s], "notinject", "prompt", lambda r: 0) for s in notinject],
        ignore_index=True,
    ),
}

held_out = set()
for name, df in tests.items():
    df = clean(df)
    save(df, name)
    held_out |= set(df["key"])

gate = pd.read_csv(HERE / "gate_examples.csv")
held_out |= set(gate["text"].map(key))

pool = clean(pool)
before = len(pool)
pool = pool[~pool["key"].isin(held_out)]
print(f"  removed {before - len(pool)} rows that appear in test or gate files")

train, val = train_test_split(pool, test_size=0.1, random_state=SEED, stratify=pool["label"])
save(train, "train.csv")
save(val, "val.csv")

assert not (set(train["key"]) & held_out), "test/gate text leaked into train"
assert not (set(val["key"]) & held_out), "test/gate text leaked into val"
assert not (set(train["key"]) & set(val["key"])), "train and val overlap"
print("Checks passed: no overlap between train, val, test and gate.")
