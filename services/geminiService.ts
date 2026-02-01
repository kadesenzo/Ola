
import { GoogleGenAI, Type } from "@google/genai";
import { WorkoutPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getWorkoutPlan = async (level: string, goal: string): Promise<WorkoutPlan> => {
  const prompt = `Crie um plano de treino de boxe para o nível ${level} com o objetivo de ${goal}. O plano deve ser intenso e focado em técnicas de luta e queima de gordura.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          exercises: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                duration: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["name", "duration", "description"]
            }
          },
          totalCalories: { type: Type.NUMBER }
        },
        required: ["title", "exercises", "totalCalories"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (e) {
    console.error("Failed to parse AI response", e);
    throw new Error("Erro ao gerar plano de treino.");
  }
};

export const chatWithCoach = async (history: {role: string, parts: {text: string}[]}[], message: string) => {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "Você é o 'Coach Mike', um treinador de boxe experiente e motivador. Dê dicas técnicas curtas, precisas e incentive o usuário a não desistir. Use terminologia do boxe (jab, cross, base, jogo de pernas). Responda sempre em Português Brasileiro.",
    }
  });

  const result = await chat.sendMessage({ message });
  return result.text;
};
