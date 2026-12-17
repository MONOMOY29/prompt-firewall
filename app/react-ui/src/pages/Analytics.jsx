import { useEffect, useState } from "react";
import { AlertCircle, BarChart3, Info } from "lucide-react";
import { ComparisonChart } from "../components/analytics/ComparisonChart";
import { ResultsTable } from "../components/analytics/ResultsTable";
import { TestResultsTable } from "../components/analytics/TestResultsTable";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";

export function Analytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadResults() {
      try {
        const res = await fetch("/results.json", { signal: controller.signal });
        if (!res.ok) {
          throw new Error("Failed to load results");
        }
        const json = await res.json();
        if (!json || !Array.isArray(json.systems)) {
          throw new Error("Invalid results format");
        }
        setData(json);
        setError(false);
      } catch (err) {
        if (err?.name !== "AbortError") {
          setData(null);
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadResults();
    return () => controller.abort();
  }, []);

  if (isLoading) {
    return (
      <Card title="Analytics & Evaluation">
        <p className="text-sm text-[var(--text-muted)]">Loading evaluation results...</p>
      </Card>
    );
  }

  if (error || !data) {
    return (
      <Card
        title="Analytics & Evaluation"
        action={<Badge variant="neutral" icon={AlertCircle}>Unavailable</Badge>}
      >
        <p className="text-sm text-[var(--text-muted)]">
          Results not available yet
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card
        title="Analytics & Evaluation"
        subtitle="Validation-set evaluation (val.csv)"
        action={<Badge variant="accent" icon={BarChart3}>Validation results</Badge>}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3">
            <p className="text-xs font-medium text-[var(--text-muted)]">Source</p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-main)]">
              {data.source || "Not available"}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3">
            <p className="text-xs font-medium text-[var(--text-muted)]">Dataset Split</p>
            <p className="mt-1 text-sm font-semibold text-[var(--text-main)]">
              {data.split || "Not available"}
            </p>
          </div>
        </div>

        {data.note && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs text-[var(--text-muted)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <p>{data.note}</p>
          </div>
        )}
      </Card>

      <ResultsTable systems={data.systems} />
      <ComparisonChart systems={data.systems} />
      <TestResultsTable />
    </div>
  );
}
