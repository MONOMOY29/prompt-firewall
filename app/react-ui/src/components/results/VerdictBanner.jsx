import { ShieldAlert, ShieldCheck } from "lucide-react";

export function VerdictBanner({ verdict }) {
  if (verdict !== "allow" && verdict !== "block") {
    return null;
  }

  const isAllowed = verdict === "allow";

  return (
    <div
      role="status"
      className={[
        "flex items-center justify-between gap-3 rounded-xl border px-4 py-3",
        isAllowed
          ? "border-[#16A34A]/40 bg-[#16A34A]/15 text-[#15803D] dark:text-[#4ADE80]"
          : "border-[#DC2626]/40 bg-[#DC2626]/15 text-[#B91C1C] dark:text-[#F87171]",
      ].join(" ")}
    >
      <div className="flex items-center gap-3">
        {isAllowed ? (
          <ShieldCheck className="h-6 w-6 shrink-0 text-[#16A34A]" aria-hidden="true" />
        ) : (
          <ShieldAlert className="h-6 w-6 shrink-0 text-[#DC2626]" aria-hidden="true" />
        )}
        <div>
          <p className="text-lg font-bold tracking-wide">
            {isAllowed ? "ALLOWED" : "BLOCKED"}
          </p>
          <p className="text-xs opacity-90">
            {isAllowed
              ? "Prompt passed inspection."
              : "Prompt flagged as a potential injection or jailbreak."}
          </p>
        </div>
      </div>
    </div>
  );
}
