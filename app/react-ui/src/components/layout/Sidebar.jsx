import { NavLink } from "react-router-dom";
import {
  BarChart3,
  LayoutDashboard,
  ScanSearch,
  Settings,
  Shield,
  ShieldAlert,
  X,
} from "lucide-react";

export const NAV_ITEMS = [
  { to: "/", label: "Prompt Scanner", icon: ScanSearch, end: true },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/output-guard", label: "Output Guard", icon: ShieldAlert },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Primary navigation"
        className={[
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col p-4 transition-transform duration-200 lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="glass-panel flex h-full flex-col justify-between p-4">
          <div>
            <div className="mb-6 flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#087A45]/15 text-[#087A45] dark:bg-[#39D98A]/15 dark:text-[#39D98A]">
                  <Shield className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-tight text-[var(--text-main)]">
                    AI Firewall
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Doomsnight 2026
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-main)] lg:hidden"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="space-y-1">
              {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      isActive
                        ? "bg-[#087A45]/15 text-[#087A45] dark:bg-[#39D98A]/15 dark:text-[#39D98A] border border-[#087A45]/25 dark:border-[#39D98A]/25"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-main)] border border-transparent",
                    ].join(" ")
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-3 py-2.5 text-xs text-[var(--text-muted)]">
            <p className="font-medium text-[var(--text-main)]">
              Tier 3 #02
            </p>
            <p className="mt-0.5">UI Shell &amp; Design System</p>
          </div>
        </div>
      </aside>
    </>
  );
}
