export function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  type = "button",
  disabled = false,
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-[#087A45] text-white hover:bg-[#0A8F51] dark:bg-[#39D98A] dark:text-[#061B13] dark:hover:bg-[#52E29B] font-semibold",
    secondary:
      "bg-[var(--bg-secondary)] text-[var(--text-main)] border border-[var(--border-subtle)] hover:border-[var(--accent)]",
    ghost:
      "bg-transparent text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-secondary)]",
    danger:
      "bg-[#DC2626] text-white hover:bg-[#B91C1C] font-semibold",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs rounded-lg gap-1.5",
    md: "px-4 py-2 text-sm rounded-xl gap-2",
    lg: "px-5 py-2.5 text-sm rounded-xl gap-2",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={[
        "inline-flex items-center justify-center transition-colors cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-app)]",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}
