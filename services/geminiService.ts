
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AspectRatio, B2BScenario } from '../types';

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

/**
 * Uses Gemini 3 Flash to transform ad copy into a highly detailed visual prompt
 * for B2B realistic scenarios.
 */
export async function generateVisualPrompt(
  productName: string,
  adCopy: string,
  scenario: B2BScenario
): Promise<string> {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `
      You are an expert B2B creative director. 
      Convert the following product information and ad copy into a detailed VISUAL prompt for an AI image generator.
      
      Product: ${productName}
      Ad Copy: ${adCopy}
      Setting: ${scenario}
      
      Requirements:
      1. Focus on "Realism" and "Professionalism".
      2. Place the product naturally in the ${scenario}.
      3. The lighting should be professional (cinematic office lighting, natural daylight, or high-end studio lighting).
      4. Describe materials (brushed metal, glass, high-quality plastic).
      5. Include subtle B2B elements like professional workstations, clean industrial machinery, or minimalist retail setups.
      6. Do NOT include text or logos in the generated prompt description, focus only on the visual scene.
      
      Output only the final prompt string.
    `,
  });

  return response.text || `A professional photo of ${productName} in a ${scenario} setting, realistic textures, high quality.`;
}

/**
 * Generates an image based on a prompt and aspect ratio.
 */
export async function generateImage(
  prompt: string,
  aspectRatio: AspectRatio
): Promise<string> {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio as any,
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image data returned from Gemini 2.5 Flash Image");
}

/**
 * Edits an existing image based on a text instruction.
 */
export async function editImage(
  baseImageUrl: string,
  instruction: string,
  aspectRatio: AspectRatio
): Promise<string> {
  const ai = getAIClient();
  
  // Extract base64 data from the data URL
  const base64Data = baseImageUrl.split(',')[1];
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Data,
            mimeType: 'image/png',
          },
        },
        {
          text: instruction,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio as any,
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("Failed to edit image.");
}
