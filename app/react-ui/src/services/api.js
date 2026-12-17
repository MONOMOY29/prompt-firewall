const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";
const REQUEST_TIMEOUT_MS = 10000;
const SERVICE_ERROR_MESSAGE = "Unable to reach the security service";

export async function checkPrompt(text) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE}/check`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(SERVICE_ERROR_MESSAGE);
    }

    const data = await response.json();
    if (!data || (data.verdict !== "allow" && data.verdict !== "block")) {
      throw new Error(SERVICE_ERROR_MESSAGE);
    }

    return data;
  } catch {
    throw new Error(SERVICE_ERROR_MESSAGE);
  } finally {
    clearTimeout(timer);
  }
}
