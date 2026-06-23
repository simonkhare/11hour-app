import { GoogleGenerativeAI } from "@google/generative-ai";

// Fetch the API key safely from Vite's environment wrangler
const apiKey = import.meta.env.VITE_GEMINI_API_KEY; 
const genAI = new GoogleGenerativeAI(apiKey);

export async function generateCramDashboard(userStudyMaterial) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview", 
      systemInstruction: "You are 11thHour.ai, an aggressive, high-yield academic triage engine for engineering students cramming hours before an exam. Analyze the provided study materials and return a JSON object matching the requested schema. Focus strictly on core mechanics, vital formulas, and high-probability exam concepts. Eliminate all conversational filler.",
    });

    const generationConfig = {
      responseMimeType: "application/json",
      responseSchema: {
        type: "object",
        properties: {
          cheatSheet: {
            type: "array",
            items: {
              type: "object",
              properties: {
                concept: { type: "string" },
                explanationOrFormula: { type: "string" }
              }
            }
          },
          flashcards: {
            type: "array",
            items: {
              type: "object",
              properties: {
                question: { type: "string" },
                answer: { type: "string" }
              }
            }
          }
        }
      }
    };

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: userStudyMaterial }] }],
      generationConfig,
    });

    return JSON.parse(result.response.text());
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw error;
  }
}