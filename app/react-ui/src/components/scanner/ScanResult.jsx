import { AlertTriangle, Clock, Gauge, Layers, MessageSquareText } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { FlaggedText } from "../results/FlaggedText";
import { VerdictBanner } from "../results/VerdictBanner";

function formatRisk(risk) {
  if (typeof risk !== "number" || Number.isNaN(risk)) {
    return "—";
  }
  return `${(risk * 100).toFixed(1)}%`;
}

function formatLayer(layer) {
  if (layer === "rules") return "Rules";
  if (layer === "model") return "Model";
  return typeof layer === "string" && layer.trim() ? layer : "—";
}

function formatLatency(latencyMs) {
  if (typeof latencyMs !== "number" || Number.isNaN(latencyMs)) {
    return "—";
  }
  return `${Math.round(latencyMs)} ms`;
}

export function ScanResult({
  result,
  submittedText = "",
  isSample = false,
  error,
  isLoading,
}) {
  if (error) {
    return (
      <Card title="Inspection Result">
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-[#DC2626]/40 bg-[#DC2626]/15 px-4 py-3 text-[#B91C1C] dark:text-[#F87171]"
        >
          <AlertTriangle className="h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
          <p className="text-sm font-semibold">{error}</p>
        </div>
      </Card>
    );
  }

  if (!result) {
    return (
      <Card title="Inspection Result">
        <p className="text-sm text-[var(--text-muted)]">
          {isLoading
            ? "Inspecting prompt..."
            : "Enter or select a prompt above and click Analyze Prompt to inspect it."}
        </p>
      </Card>
    );
  }

  return (
    <Card
      title="Inspection Result"
      action={
        <div className="flex items-center gap-2">
          {isSample && <Badge variant="warning">SAMPLE DATA</Badge>}
          {isLoading && (
            <span className="text-xs font-medium text-[var(--text-muted)]">
              Updating...
            </span>
          )}
        </div>
      }
    >
      <div className="space-y-4">
        <VerdictBanner verdict={result.verdict} />

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3">
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Risk</span>
            </div>
            <p className="mt-1 text-base font-semibold text-[var(--text-main)]">
              {formatRisk(result.risk)}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3">
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Detection Layer</span>
            </div>
            <p className="mt-1 text-base font-semibold text-[var(--text-main)]">
              {formatLayer(result.layer)}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3">
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Latency</span>
            </div>
            <p className="mt-1 text-base font-semibold text-[var(--text-main)]">
              {formatLatency(result.latency_ms)}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
            <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reason</span>
          </div>
          <p className="text-sm text-[var(--text-main)]">
            {result.reason || "—"}
          </p>
        </div>

        <FlaggedText text={submittedText} flagged={result.flagged} />
      </div>
    </Card>
  );
}
