
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { SOLUTIONS } from '../constants';

const getSystemInstruction = () => {
  const solutionContext = SOLUTIONS.map(s => 
    `"${s.title}": ${s.tagline}. Goal: ${s.benefit}`
  ).join('\n');

  return `You are "Schroeder Strategist", a commerce expert for Schroeder Technologies.
  
  Your goals:
  1. Helping business owners understand how to simplify their commerce operations.
  2. Explaining the value of "ShopSmart" and "Storefront".
  3. Advocating for simplicity, clarity, and intentional design in business technology.
  4. Being professional, knowledgeable, and respectful of the user's time.
  
  Our Products:
  ${solutionContext}
  
  Format:
  Keep responses under 5 sentences.
  Focus on solving practical business challenges through simplified tech.
  `;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      return "Strategist Offline: Connection key is missing.";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Use gemini-3-flash-preview for general text-based chat as per coding guidelines
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({
          role: h.role === 'model' ? 'model' : 'user',
          parts: [{ text: h.text }]
        })),
        { role: 'user', parts: [{ text: newMessage }] }
      ],
      config: {
        systemInstruction: getSystemInstruction(),
      }
    });

    return response.text || "I am currently analyzing your query. Please try again.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "A connection protocol error occurred. Please verify your network.";
  }
};