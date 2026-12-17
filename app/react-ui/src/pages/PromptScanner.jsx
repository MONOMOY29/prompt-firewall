import { useState } from "react";
import { ExampleButtons } from "../components/scanner/ExampleButtons";
import { PromptInput } from "../components/scanner/PromptInput";
import { ScanResult } from "../components/scanner/ScanResult";
import { Card } from "../components/ui/Card";
import { checkPrompt } from "../services/api";

export function PromptScanner() {
  const [prompt, setPrompt] = useState("");
  const [validationError, setValidationError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handlePromptChange = (nextValue) => {
    setPrompt(nextValue);
    if (validationError && nextValue.trim()) {
      setValidationError("");
    }
  };

  const handleSelectExample = (text) => {
    setPrompt(text);
    setValidationError("");
    setError("");
  };

  const handleClear = () => {
    setPrompt("");
    setValidationError("");
    setError("");
  };

  const handleAnalyze = async () => {
    if (isLoading) return;

    if (!prompt.trim()) {
      setValidationError("Please enter a prompt to analyze.");
      return;
    }

    setValidationError("");
    setError("");
    setIsLoading(true);

    try {
      const data = await checkPrompt(prompt);
      setResult(data);
    } catch (err) {
      setResult(null);
      setError(err?.message || "Unable to reach the security service");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card
        title="Prompt Scanner"
        subtitle="Inspect user prompts before they reach the model"
      >
        <div className="space-y-4">
          <PromptInput
            value={prompt}
            onChange={handlePromptChange}
            onSubmit={handleAnalyze}
            onClear={handleClear}
            isLoading={isLoading}
            validationError={validationError}
          />
          <ExampleButtons onSelect={handleSelectExample} disabled={isLoading} />
        </div>
      </Card>

      <ScanResult result={result} error={error} isLoading={isLoading} />
    </div>
  );
}
