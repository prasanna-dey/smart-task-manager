import { GoogleGenAI } from "@google/genai";
import { CATEGORIES } from "../models/Task.js";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeTask({ title, description }) {
  const today = new Date().toISOString().slice(0, 10);

  const prompt = `You are a productivity assistant. Today is ${today}.
Analyze the task below and reply ONLY with JSON in exactly this format:
{"priority":"low|medium|high","category":"${CATEGORIES.join("|")}","deadlineDays":<realistic number of days from today>,"reason":"<one short sentence>"}

Pick the category that fits the task best. Use "Other" if none fits.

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
    const category = CATEGORIES.includes(data.category) ? data.category : "Other";
    const days = Math.min(Math.max(Number(data.deadlineDays) || 3, 1), 60);

    const deadline = new Date();
    deadline.setDate(deadline.getDate() + days);

    return { priority, category, deadline, aiReason: data.reason || "" };
  } catch (err) {
    console.error("AI error:", err.message);
    return { priority: "medium", aiReason: "AI unavailable, default priority set" };
  }
}