import { GoogleGenerativeAI, Part } from "@google/generative-ai";

const FREE_TIER_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-3.1-flash-lite",
] as const;

export function getGeminiApiKey(): string | undefined {
  return process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
}

export async function generateGeminiJson<T>(
  parts: (string | Part)[],
  maxOutputTokens = 1024
): Promise<{ data: T; model: string }> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const formattedParts: Part[] = parts.map((p) =>
    typeof p === "string" ? { text: p } : p
  );

  let lastError: unknown;
  for (const modelName of FREE_TIER_MODELS) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.3,
          maxOutputTokens,
        },
      });
      const result = await model.generateContent({
        contents: [{ role: "user", parts: formattedParts }],
      });
      const text = result.response.text();
      return { data: JSON.parse(text) as T, model: modelName };
    } catch (err) {
      lastError = err;
      console.warn(`Gemini model ${modelName} failed:`, err);
    }
  }

  throw lastError ?? new Error("All Gemini free-tier models failed.");
}
