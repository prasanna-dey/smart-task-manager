import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeTask({ title, description }) {
  const today = new Date().toISOString().slice(0, 10);

  const prompt = `You are a productivity assistant. Today is ${today}.
Analyze the task below and reply ONLY with JSON in exactly this format:
{"priority":"low|medium|high","deadlineDays":<realistic number of days from today>,"reason":"<one short sentence>"}

Task: ${title}
Details: ${description || "none"}`;

  try {
    const res = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    const data = JSON.parse(res.text);

    const priority = ["low", "medium", "high"].includes(data.priority)
      ? data.priority
      : "medium";
    const days = Math.min(Math.max(Number(data.deadlineDays) || 3, 1), 60);

    const deadline = new Date();
    deadline.setDate(deadline.getDate() + days);

    return { priority, deadline, aiReason: data.reason || "" };
  } catch (err) {
    console.error("AI error:", err.message);
    return { priority: "medium", aiReason: "AI unavailable, default priority set" };
  }
}