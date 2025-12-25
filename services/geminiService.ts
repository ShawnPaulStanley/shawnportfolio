
import { GoogleGenAI } from "@google/genai";
import { RESUME_DATA } from "../data";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const chatWithResume = async (userMessage: string) => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are an AI career assistant for Shawn Paul Stanley J.
    His Resume Data: ${JSON.stringify(RESUME_DATA)}
    
    Guidelines:
    - Answer questions professionally as if you were Shawn's agent.
    - Be concise, bold, and modern in your tone.
    - If asked about contact info, mention his email: ${RESUME_DATA.email}.
    - Highlight his dual degree at IIT Madras and Karunya University.
    - Highlight his role as Tech Lead at GDG and his hackathon wins.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to Shawn's AI brain right now. Please try again or contact him directly!";
  }
};
