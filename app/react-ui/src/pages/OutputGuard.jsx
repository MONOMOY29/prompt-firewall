import { useState } from "react";
import { ShieldAlert } from "lucide-react";
import { GuardResult } from "../components/output-guard/GuardResult";
import {
  DEMO_CLEAN_REPLY,
  DEMO_LEAKY_REPLY,
  ReplyInput,
} from "../components/output-guard/ReplyInput";
import { Badge } from "../components/ui/Badge";
import { Card } from "../components/ui/Card";
import { checkOutput } from "../services/api";

export function OutputGuard() {
  const [reply, setReply] = useState("");
  const [checkedReply, setCheckedReply] = useState("");
  const [activeDemoLabel, setActiveDemoLabel] = useState("");
  const [validationError, setValidationError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleReplyChange = (nextValue) => {
    setReply(nextValue);
    setActiveDemoLabel("");
    if (validationError && nextValue.trim()) {
      setValidationError("");
    }
  };

  const handleSimulateLeaky = () => {
    setReply(DEMO_LEAKY_REPLY);
    setActiveDemoLabel("Leaky reply");
    setValidationError("");
    setError("");
  };

  const handleSimulateClean = () => {
    setReply(DEMO_CLEAN_REPLY);
    setActiveDemoLabel("Clean reply");
    setValidationError("");
    setError("");
  };

  const handleClear = () => {
    setReply("");
    setActiveDemoLabel("");
    setValidationError("");
    setError("");
  };

  const handleCheckReply = async () => {
    if (isLoading) return;

    if (!reply.trim()) {
      setValidationError("Please enter or simulate a reply to check.");
      return;
    }

    const currentReply = reply;
    setValidationError("");
    setError("");
    setIsLoading(true);

    try {
      const data = await checkOutput(currentReply);
      setCheckedReply(currentReply);
      setResult(data);
    } catch (err) {
      setResult(null);
      setCheckedReply("");
      setError(err?.message || "Output guard unavailable");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card
        title="Output Guard"
        subtitle="Inspect simulated bot replies before showing them to the user"
        action={
          <Badge variant="warning" icon={ShieldAlert}>
            SIMULATED LEAKY BOT
          </Badge>
        }
      >
        <ReplyInput
          value={reply}
          onChange={handleReplyChange}
          onSubmit={handleCheckReply}
          onClear={handleClear}
          onSimulateLeaky={handleSimulateLeaky}
          onSimulateClean={handleSimulateClean}
          activeDemoLabel={activeDemoLabel}
          isLoading={isLoading}
          validationError={validationError}
        />
      </Card>

      <GuardResult
        result={result}
        checkedReply={checkedReply}
        error={error}
        isLoading={isLoading}
      />
    </div>
  );
}
