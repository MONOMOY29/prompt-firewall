import { Menu, ShieldCheck } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Toggle } from "../ui/Toggle";

export function Topbar({ title, isDark, onToggleTheme, onOpenMenu }) {
  return (
    <header className="glass-panel flex items-center justify-between gap-4 px-4 py-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation"
          className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-main)] lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--text-main)]">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Badge variant="accent" icon={ShieldCheck} className="hidden sm:inline-flex">
          Command Center
        </Badge>
        <Toggle isDark={isDark} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
