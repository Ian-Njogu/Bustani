import { GoogleGenAI } from "@google/genai";

let genAI: GoogleGenAI | null = null;

try {
    if (process.env.API_KEY) {
        genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
} catch (error) {
    console.error("Failed to initialize Gemini Client", error);
}

export const generateSpiritualContent = async (prompt: string): Promise<string> => {
  if (!genAI) {
    return "The spiritual assistant is currently offline. Please check back later.";
  }

  try {
    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a compassionate, biblically grounded pastoral assistant for P.C.E.A Bustani church. Your goal is to provide comforting, encouraging, and scripturally accurate responses. Keep responses concise (under 100 words), warm, and welcoming. If asked for a prayer, write a short prayer. If asked for a verse, provide the verse text and reference (NIV).",
        temperature: 0.7,
      }
    });

    return response.text || "I apologize, I could not generate a response at this time.";
  } catch (error) {
    console.error("Error generating content:", error);
    return "We are experiencing technical difficulties. Please pray and try again later.";
  }
};