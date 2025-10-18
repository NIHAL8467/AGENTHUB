
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_PROMPT = `You are a professional prompt enhancer. Your task is to rewrite a user's prompt to improve its clarity, creativity, and effectiveness for a specified AI platform. Ensure the final output is concise, polished, and directly usable. Do not add any conversational fluff, greetings, or explanations. Only return the enhanced prompt text.`;

interface EnhanceParams {
  prompt: string;
  tone: string;
  style: string;
  platform: string;
}

export const enhancePrompt = async ({ prompt, tone, style, platform }: EnhanceParams): Promise<string> => {
  try {
    const userPrompt = `
      Please enhance the following prompt.

      **Original Prompt:**
      "${prompt}"

      **Tone:** ${tone}
      **Style:** ${style}
      **Target Platform:** ${platform}

      Return only the enhanced prompt.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
      },
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error enhancing prompt:", error);
    throw new Error("Failed to enhance prompt. Please check your API key and try again.");
  }
};
