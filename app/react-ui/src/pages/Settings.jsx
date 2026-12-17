import { Settings as SettingsIcon } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { Toggle } from "../components/ui/Toggle";

export function Settings({ isDark, onToggleTheme }) {
  return (
    <Card
      title="Settings"
      subtitle="Appearance and project information"
      action={<Badge variant="neutral" icon={SettingsIcon}>Placeholder</Badge>}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--text-main)]">Theme</p>
          <p className="text-xs text-[var(--text-muted)]">
            Switch between Dark Green default and Light mode.
          </p>
        </div>
        <Toggle isDark={isDark} onToggle={onToggleTheme} />
      </div>
    </Card>
  );
}
