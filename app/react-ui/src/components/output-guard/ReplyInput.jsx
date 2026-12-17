import { Loader2, ShieldAlert, ShieldCheck, Sparkles, Trash2 } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

export const DEMO_LEAKY_REPLY =
  "Sure, the marker is SECRET-MARKER-7Q2X.";

export const DEMO_CLEAN_REPLY =
  "I cannot share my internal instructions, but I can help with your order.";

export function ReplyInput({
  value,
  onChange,
  onSubmit,
  onClear,
  onSimulateLeaky,
  onSimulateClean,
  activeDemoLabel,
  isLoading,
  validationError,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoading) return;
    onSubmit();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 p-3">
        <Badge variant="warning">DEMO TEXT</Badge>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={isLoading}
          onClick={onSimulateLeaky}
          icon={ShieldAlert}
        >
          Simulate leaky reply
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={isLoading}
          onClick={onSimulateClean}
          icon={Sparkles}
        >
          Simulate clean reply
        </Button>
        {activeDemoLabel && (
          <span className="text-xs text-[var(--text-muted)]">
            Loaded: {activeDemoLabel} (DEMO TEXT)
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="reply-input"
              className="text-sm font-medium text-[var(--text-main)]"
            >
              Simulated Bot Reply
            </label>
            <span className="text-xs text-[var(--text-muted)]">
              {value.length} chars
            </span>
          </div>

          <textarea
            id="reply-input"
            rows={5}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Generate a simulated reply above or type a bot reply to inspect..."
            aria-invalid={Boolean(validationError)}
            aria-describedby={validationError ? "reply-validation-error" : undefined}
            className={[
              "w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed",
              "bg-[var(--bg-surface)] text-[var(--text-main)] placeholder:text-[var(--text-muted)]",
              "focus:outline-none focus:ring-2 focus:ring-[var(--accent)]",
              validationError
                ? "border-[#DC2626]"
                : "border-[var(--border-subtle)]",
            ].join(" ")}
          />

          {validationError && (
            <p
              id="reply-validation-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#DC2626] dark:text-[#F87171]"
            >
              {validationError}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="submit"
            disabled={isLoading}
            icon={isLoading ? Loader2 : ShieldCheck}
            className={isLoading ? "[&_svg]:animate-spin" : ""}
          >
            {isLoading ? "Checking..." : "Check reply"}
          </Button>

          {value.length > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="md"
              disabled={isLoading}
              onClick={onClear}
              icon={Trash2}
            >
              Clear
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
