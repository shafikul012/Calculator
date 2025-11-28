import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Define the model
const modelId = "gemini-2.5-flash";

export const explainResult = async (expression: string, result: string): Promise<string> => {
  if (!apiKey) return "API Key missing.";
  
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `Explain specifically how the result "${result}" is derived from the expression "${expression}". 
      Keep it concise, professional, and educational.`,
    });
    return response.text || "No explanation available.";
  } catch (error) {
    return "Could not generate explanation.";
  }
};