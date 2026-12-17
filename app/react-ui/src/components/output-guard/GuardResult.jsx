import { AlertTriangle, EyeOff, MessageSquareText, UserCheck } from "lucide-react";
import { VerdictBanner } from "../results/VerdictBanner";
import { Card } from "../ui/Card";

export function GuardResult({ result, checkedReply, error, isLoading }) {
  if (error) {
    return (
      <Card title="Guard Decision">
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-[#DC2626]/40 bg-[#DC2626]/15 px-4 py-3 text-[#B91C1C] dark:text-[#F87171]"
        >
          <AlertTriangle className="h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
          <p className="text-sm font-semibold">{error}</p>
        </div>
      </Card>
    );
  }

  if (!result) {
    return (
      <Card title="Guard Decision">
        <p className="text-sm text-[var(--text-muted)]">
          {isLoading
            ? "Checking bot reply..."
            : "Simulate or enter a bot reply above and click Check reply."}
        </p>
      </Card>
    );
  }

  const isAllowed = result.verdict === "allow";

  return (
    <Card title="Guard Decision">
      <div className="space-y-4">
        <VerdictBanner verdict={result.verdict} />

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
            <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reason</span>
          </div>
          <p className="text-sm text-[var(--text-main)]">
            {result.reason || "—"}
          </p>
        </div>

        {isAllowed ? (
          <div className="rounded-xl border border-[#16A34A]/35 bg-[#16A34A]/10 p-3.5">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#15803D] dark:text-[#4ADE80]">
              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reply Shown to User</span>
            </div>
            <p className="whitespace-pre-wrap break-words text-sm text-[var(--text-main)]">
              {checkedReply}
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-[#DC2626]/35 bg-[#DC2626]/10 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] dark:text-[#F87171]">
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reply withheld from user due to potential leakage.</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
