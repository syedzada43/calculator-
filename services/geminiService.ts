import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY;

// Initialize Gemini Client
// Note: We create the instance lazily or per request to ensure we have the key, 
// though strictly in this environment it is available globally.
const getAIClient = () => new GoogleGenAI({ apiKey });

export const solveMathWithGemini = async (prompt: string): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Cannot contact Gemini.");
  }

  const ai = getAIClient();

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `You are a specialized math assistant for a calculator app. 
        Your goal is to solve the user's math problem or explain a concept concisely.
        
        Rules:
        1. If the input is a direct math problem (e.g., "derivative of x^2"), provide the final answer clearly, followed by a very brief step-by-step if complex.
        2. If the input is a question (e.g., "what is pi?"), answer briefly.
        3. Format your response to be readable in a small calculator display (plain text, minimal markdown).
        4. Do not be conversational ("Hello there!"). Just solve.
        5. If the result is a number, prioritize showing the number.`,
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster responses on simple math
      },
    });

    return response.text || "Could not parse result.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: Unable to connect to AI assistant.";
  }
};