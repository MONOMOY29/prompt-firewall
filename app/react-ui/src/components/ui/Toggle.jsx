import { Moon, Sun } from "lucide-react";

export function Toggle({ isDark, onToggle, className = "" }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={!isDark}
      className={[
        "inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)]",
        "bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-main)]",
        "hover:border-[var(--accent)] transition-colors cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-[#39D98A]" aria-hidden="true" />
          <span>Light</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-[#087A45]" aria-hidden="true" />
          <span>Dark</span>
        </>
      )}
    </button>
  );
}
