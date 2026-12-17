import { ShieldAlert } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";

export function OutputGuard() {
  return (
    <Card
      title="Output Guard"
      subtitle="Response leakage inspection"
      action={<Badge variant="neutral" icon={ShieldAlert}>Placeholder</Badge>}
    >
      <p className="text-sm text-[var(--text-muted)]">
        Output Guard inspection will be connected here after Level 3A passes.
      </p>
    </Card>
  );
}
