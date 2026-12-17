export function Card({
  children,
  title,
  subtitle,
  action,
  glass = true,
  className = "",
}) {
  return (
    <section
      className={[
        glass
          ? "glass-panel"
          : "rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm",
        "p-5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {(title || subtitle || action) && (
        <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && (
              <h2 className="text-base font-semibold tracking-tight text-[var(--text-main)]">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
