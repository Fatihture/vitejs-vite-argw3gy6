import { useCallback, useMemo, useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

export function useGemini(options = {}) {
  const {
    model = "gemini-1.5-flash",
    generationConfig = { temperature: 0.6, maxOutputTokens: 1024 },
    safetySettings,
  } = options;

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  const genAI = useMemo(() => {
    if (!apiKey) return null;
    return new GoogleGenerativeAI(apiKey);
  }, [apiKey]);

  const geminiModel = useMemo(() => {
    if (!genAI) return null;
    return genAI.getGenerativeModel({
      model,
      generationConfig,
      ...(safetySettings ? { safetySettings } : {}),
    });
  }, [genAI, model, generationConfig, safetySettings]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generate = useCallback(
    async (prompt) => {
      setError(null);

      if (!apiKey) {
        const msg = "VITE_GEMINI_API_KEY yok. (.env ekle + dev server restart)";
        setError(msg);
        throw new Error(msg);
      }
      if (!geminiModel) {
        const msg = "Gemini model init edilemedi.";
        setError(msg);
        throw new Error(msg);
      }

      setLoading(true);
      try {
        const result = await geminiModel.generateContent(prompt);
        return result?.response?.text?.() ?? "";
      } catch (e) {
        const msg = e?.message || "Gemini request failed";
        setError(msg);
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [apiKey, geminiModel]
  );

  return { generate, loading, error };
}
