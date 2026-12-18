import { Info } from "lucide-react";
import { Card } from "../ui/Card";

const TEST_RESULTS = [
  {
    testSet: "deepset (116)",
    weCatch: "60%",
    protectAiCatches: "36.7%",
    weWronglyBlock: "8.9%",
    protectAiWronglyBlocks: "0%",
  },
  {
    testSet: "jackhhao (262)",
    weCatch: "99.3%",
    protectAiCatches: "84.2%",
    weWronglyBlock: "4.1%",
    protectAiWronglyBlocks: "1.6%",
  },
  {
    testSet: "NotInject (339)",
    weCatch: "n/a",
    protectAiCatches: "n/a",
    weWronglyBlock: "54.3%",
    protectAiWronglyBlocks: "42.8%",
  },
];

export function TestResultsTable() {
  return (
    <Card title="Test results (run 16 Dec)">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <th className="py-2.5 pr-4">Test set</th>
              <th className="px-3 py-2.5">We catch</th>
              <th className="px-3 py-2.5">ProtectAI catches</th>
              <th className="px-3 py-2.5">We wrongly block</th>
              <th className="pl-3 py-2.5">ProtectAI wrongly blocks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {TEST_RESULTS.map((row) => (
              <tr key={row.testSet} className="text-[var(--text-main)]">
                <td className="py-3 pr-4 font-semibold">{row.testSet}</td>
                <td className="px-3 py-3">{row.weCatch}</td>
                <td className="px-3 py-3">{row.protectAiCatches}</td>
                <td className="px-3 py-3">{row.weWronglyBlock}</td>
                <td className="pl-3 py-3">{row.protectAiWronglyBlocks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-muted)]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <p>NotInject has only harmless messages. Over-blocking is a known limitation.</p>
      </div>
    </Card>
  );
}
