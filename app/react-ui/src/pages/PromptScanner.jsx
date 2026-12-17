import { ScanSearch } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";

export function PromptScanner() {
  return (
    <Card
      title="Prompt Scanner"
      subtitle="Real-time prompt injection and jailbreak inspection"
      action={<Badge variant="neutral" icon={ScanSearch}>Placeholder</Badge>}
    >
      <p className="text-sm text-[var(--text-muted)]">
        Prompt scanner input, example prompts, and inspection results will be
        connected here in the next stage.
      </p>
    </Card>
  );
}
