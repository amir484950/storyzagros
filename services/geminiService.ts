import { GoogleGenAI, Type } from "@google/genai";
import { AIResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMarketingCopy = async (productName: string): Promise<AIResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a catchy, short, and punchy marketing copy for an Instagram Story selling: "${productName}". 
      Language: Persian (Farsi).
      
      Requirements:
      1. Title: Short product name (max 5 words).
      2. Subtitle: A call to action or key benefit (max 7 words).
      3. BadgeText: A discount or price hook (max 4 words).
      
      Example output style (do not copy, just style):
      Title: فلزیاب دئوس 2
      Subtitle: دریافت قیمت کلمه فرانسه
      BadgeText: قیمت عالی با تخفیف ویژه
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            subtitle: { type: Type.STRING },
            badgeText: { type: Type.STRING },
          },
          required: ["title", "subtitle", "badgeText"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as AIResponse;
    }
    
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Error generating copy:", error);
    // Fallback in case of error
    return {
      title: productName,
      subtitle: "بهترین کیفیت را تجربه کنید",
      badgeText: "پیشنهاد ویژه",
    };
  }
};