
import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini API client using the environment variable directly as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateItineraryDraft(params: {
  groupSize: number;
  regions: string[];
  duration: number;
  notes: string;
}) {
  // Construct a focused user prompt.
  const userPrompt = `Create a gentle, welcoming high-level tour itinerary for a group of ${params.groupSize} travelers visiting ${params.regions.join(" and ")} for ${params.duration} days.
  Context: ${params.notes}.
  
  Focus on:
  - Authentic cultural moments.
  - Comfortable, quality experiences.
  - A friendly and personal tone.
  
  Keep the response brief, formatted in simple day-by-day blocks.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        // Personable, welcoming tone.
        systemInstruction: "You are a friendly, expert local travel mate from Vietmate.com. You help people see the heart of Vietnam with a warm, professional, and humble attitude.",
        temperature: 0.7,
        topP: 0.8,
      }
    });

    return response.text || "I'm having a little trouble thinking of ideas right now. But don't worry, our team will help you soon!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our AI is taking a quick break. A human travel mate will be in touch with a beautiful plan shortly!";
  }
}
