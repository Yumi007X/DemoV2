
import { GoogleGenAI } from "@google/genai";

// Always use the process.env.API_KEY directly as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getShoppingAdvice = async (query: string, currentCart: any[]) => {
  try {
    const cartContext = currentCart.length > 0 
      ? `Current cart: ${currentCart.map(item => `${item.name} (x${item.quantity})`).join(', ')}`
      : 'Cart is empty.';

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful IT shopping assistant for "IT Shop". 
      Context: ${cartContext}
      User Query: ${query}
      Please provide a friendly, professional response in Thai. 
      Help them choose IT products or answer technical questions. Keep it concise.`,
    });

    // Directly accessing .text property as per guidelines.
    return response.text || "ขออภัยครับ ระบบมีปัญหาเล็กน้อย ลองใหม่อีกครั้งนะครับ";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "ขออภัยครับ ไม่สามารถเชื่อมต่อกับ AI ได้ในขณะนี้";
  }
};
