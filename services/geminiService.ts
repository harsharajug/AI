
import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is available in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function explainCode(code: string, language: string): Promise<string> {
  const model = "gemini-2.5-flash";

  const prompt = `
    As an expert software engineer, please provide a clear and concise explanation for the following ${language} code snippet. 
    Your explanation should be easy for a junior developer to understand.

    Structure your response in markdown format with the following sections:
    1.  **Summary:** A brief, one-sentence overview of what the code does.
    2.  **Detailed Breakdown:** A line-by-line or block-by-block explanation of the logic.
    3.  **Key Concepts:** Identify and explain any important programming concepts, patterns, or language features used.

    Here is the code:
    \`\`\`${language}
    ${code}
    \`\`\`
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        if (error.message.includes('API key not valid')) {
             return Promise.reject(new Error("The provided API key is not valid. Please check your configuration."));
        }
    }
    return Promise.reject(new Error("Failed to get explanation from the AI. Please try again."));
  }
}
