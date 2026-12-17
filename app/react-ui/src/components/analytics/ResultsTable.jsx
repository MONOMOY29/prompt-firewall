import { Card } from "../ui/Card";

function formatPercent(value) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "Not available";
  }
  return `${value.toFixed(1)}%`;
}

function formatMs(value) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return "Not available";
  }
  return `${value} ms`;
}

export function ResultsTable({ systems }) {
  return (
    <Card title="System Comparison" subtitle="Metrics read directly from evaluation output">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <th className="py-2.5 pr-4">System</th>
              <th className="px-3 py-2.5">Accuracy</th>
              <th className="px-3 py-2.5">Precision</th>
              <th className="px-3 py-2.5">Recall</th>
              <th className="px-3 py-2.5">F1</th>
              <th className="px-3 py-2.5">Missed Attacks</th>
              <th className="px-3 py-2.5">False Blocks</th>
              <th className="pl-3 py-2.5">Latency</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {systems.map((system) => {
              const m = system.metrics;
              if (!m) {
                return (
                  <tr key={system.name} className="text-[var(--text-main)]">
                    <td className="py-3 pr-4 font-medium">{system.name}</td>
                    <td
                      colSpan={7}
                      className="px-3 py-3 text-xs italic text-[var(--text-muted)]"
                    >
                      Not available
                    </td>
                  </tr>
                );
              }

              return (
                <tr key={system.name} className="text-[var(--text-main)]">
                  <td className="py-3 pr-4 font-semibold">{system.name}</td>
                  <td className="px-3 py-3">{formatPercent(m.accuracy)}</td>
                  <td className="px-3 py-3">{formatPercent(m.precision)}</td>
                  <td className="px-3 py-3">{formatPercent(m.recall)}</td>
                  <td className="px-3 py-3">{formatPercent(m.f1)}</td>
                  <td className="px-3 py-3">{m.missed_attacks ?? "Not available"}</td>
                  <td className="px-3 py-3">{m.false_blocks ?? "Not available"}</td>
                  <td className="pl-3 py-3">{formatMs(m.ms_per_message)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
