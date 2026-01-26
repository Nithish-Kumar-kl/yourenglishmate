import { GoogleGenAI } from "@google/genai";

// TO TEST LOCALLY: Replace process.env.API_KEY with your actual key string from Google AI Studio.
const API_KEY = import.meta.env.VITE_API_KEY;

export const chatWithGemini = async (prompt: string, history: any[]) => {
  if (!API_KEY) return "AI_KEY_MISSING";
  
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [...history, { role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction: "You are 'YourEnglishMate AI', a friendly English tutor for Tamil speakers. Explain things using simple Tamil analogies when helpful.",
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Something went wrong. Let's try again later!";
  }
};