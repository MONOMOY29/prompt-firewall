import { LayoutDashboard } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";

export function Dashboard() {
  return (
    <Card
      title="Security Dashboard"
      subtitle="Session activity overview"
      action={<Badge variant="neutral" icon={LayoutDashboard}>Placeholder</Badge>}
    >
      <p className="text-sm text-[var(--text-muted)]">
        Run a scan to see results. Session-only metrics will appear here once
        the scanner is connected.
      </p>
    </Card>
  );
}
