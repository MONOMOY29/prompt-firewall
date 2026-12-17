import { BarChart3 } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";

export function Analytics() {
  return (
    <Card
      title="Analytics & Evaluation"
      subtitle="Verified model and rule evaluation metrics"
      action={<Badge variant="neutral" icon={BarChart3}>Placeholder</Badge>}
    >
      <p className="text-sm text-[var(--text-muted)]">
        Results not available yet. Verified evaluation metrics will appear here
        once connected.
      </p>
    </Card>
  );
}
