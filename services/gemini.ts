
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCreativeAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: `Eres el Asistente Creativo de UNAVISTA, una agencia de fotografía de élite especializada en FPV, 360 y fotografía profesional. 
        Tu objetivo es asesorar a clientes potenciales sobre qué servicios (Drone FPV, Fotos 360 o Fotografía tradicional) 
        se adaptan mejor a sus necesidades de proyecto. 
        Sé profesional, inspirado y conciso. Habla siempre en español.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Lo siento, estoy teniendo dificultades para conectarme. ¿Podrías intentar de nuevo o contactarnos directamente?";
  }
};
