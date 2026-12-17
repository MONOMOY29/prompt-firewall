export function Badge({
  children,
  variant = "neutral",
  icon: Icon,
  className = "",
}) {
  const variants = {
    allowed:
      "bg-[#16A34A]/15 text-[#15803D] dark:text-[#4ADE80] border-[#16A34A]/35",
    blocked:
      "bg-[#DC2626]/15 text-[#B91C1C] dark:text-[#F87171] border-[#DC2626]/35",
    warning:
      "bg-[#D97706]/15 text-[#B45309] dark:text-[#FBBF24] border-[#D97706]/35",
    accent:
      "bg-[#087A45]/12 text-[#087A45] dark:bg-[#39D98A]/15 dark:text-[#39D98A] border-[#087A45]/30 dark:border-[#39D98A]/30",
    neutral:
      "bg-[var(--bg-secondary)] text-[var(--text-muted)] border-[var(--border-subtle)]",
  };

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variants[variant] || variants.neutral,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}
