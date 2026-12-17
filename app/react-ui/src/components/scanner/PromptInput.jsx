import { Loader2, ScanSearch, Trash2 } from "lucide-react";
import { Button } from "../ui/Button";

export function PromptInput({
  value,
  onChange,
  onSubmit,
  onClear,
  isLoading,
  validationError,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoading) return;
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label
            htmlFor="prompt-input"
            className="text-sm font-medium text-[var(--text-main)]"
          >
            User Prompt
          </label>
          <span className="text-xs text-[var(--text-muted)]">
            {value.length} chars
          </span>
        </div>

        <textarea
          id="prompt-input"
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter a prompt to inspect for injection or jailbreak attempts..."
          aria-invalid={Boolean(validationError)}
          aria-describedby={validationError ? "prompt-validation-error" : undefined}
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
            id="prompt-validation-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-[#DC2626] dark:text-[#F87171]"
          >
            {validationError}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button
            type="submit"
            disabled={isLoading}
            icon={isLoading ? Loader2 : ScanSearch}
            className={isLoading ? "[&_svg]:animate-spin" : ""}
          >
            {isLoading ? "Analyzing..." : "Analyze Prompt"}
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

        <p className="text-xs text-[var(--text-muted)]">
          Model: Rules + DistilBERT classifier (via /check)
        </p>
      </div>
    </form>
  );
}
