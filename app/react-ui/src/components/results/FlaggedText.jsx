import { AlertCircle } from "lucide-react";

function normalizeFlagged(flagged) {
  if (!Array.isArray(flagged)) return [];
  const seen = new Set();
  const list = [];
  for (const item of flagged) {
    const sentence =
      typeof item === "string"
        ? item
        : item && typeof item.sentence === "string"
          ? item.sentence
          : null;
    if (sentence && sentence.length > 0 && !seen.has(sentence)) {
      seen.add(sentence);
      list.push(sentence);
    }
  }
  return list;
}

function buildSegments(text, sentences) {
  if (!text) {
    return { segments: [], unmatched: sentences };
  }

  const rawRanges = [];
  const unmatched = [];

  for (const sentence of sentences) {
    let index = text.indexOf(sentence);
    if (index === -1) {
      unmatched.push(sentence);
      continue;
    }
    while (index !== -1) {
      rawRanges.push({ start: index, end: index + sentence.length });
      index = text.indexOf(sentence, index + sentence.length);
    }
  }

  rawRanges.sort((a, b) => a.start - b.start || b.end - a.end);

  const merged = [];
  for (const range of rawRanges) {
    const prev = merged[merged.length - 1];
    if (!prev || range.start >= prev.end) {
      merged.push(range);
    } else if (range.end > prev.end) {
      prev.end = range.end;
    }
  }

  const segments = [];
  let cursor = 0;
  for (const range of merged) {
    if (range.start > cursor) {
      segments.push({ text: text.slice(cursor, range.start), flagged: false });
    }
    segments.push({ text: text.slice(range.start, range.end), flagged: true });
    cursor = range.end;
  }
  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), flagged: false });
  }

  return { segments, unmatched };
}

export function FlaggedText({ text, flagged }) {
  const sentences = normalizeFlagged(flagged);

  if (sentences.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          Sentence Highlight
        </p>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Sentence-level highlighting is not available for this result.
        </p>
      </div>
    );
  }

  const { segments, unmatched } = buildSegments(text, sentences);

  return (
    <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          Submitted Prompt Highlight
        </p>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#DC2626]/35 bg-[#DC2626]/15 px-2 py-0.5 text-[11px] font-medium text-[#B91C1C] dark:text-[#F87171]">
          <AlertCircle className="h-3 w-3" aria-hidden="true" />
          Flagged
        </span>
      </div>

      <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--text-main)]">
        {segments.map((seg, idx) =>
          seg.flagged ? (
            <mark
              key={idx}
              className="mx-0.5 inline-flex items-center gap-1 rounded border border-[#DC2626]/40 bg-[#DC2626]/20 px-1.5 py-0.5 text-[#991B1B] dark:text-[#FECACA]"
            >
              <AlertCircle
                className="inline h-3.5 w-3.5 shrink-0 text-[#DC2626]"
                aria-hidden="true"
              />
              <span>{seg.text}</span>
              <span className="rounded bg-[#DC2626] px-1 py-0.2 text-[10px] font-semibold uppercase text-white">
                Flagged
              </span>
            </mark>
          ) : (
            <span key={idx}>{seg.text}</span>
          )
        )}
      </p>

      {unmatched.length > 0 && (
        <div className="rounded-lg border border-[#DC2626]/30 bg-[#DC2626]/10 p-2.5">
          <p className="text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
            Flagged:
          </p>
          <ul className="mt-1 space-y-1 text-xs text-[var(--text-main)]">
            {unmatched.map((sentence, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <AlertCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626]"
                  aria-hidden="true"
                />
                <span>{sentence}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
