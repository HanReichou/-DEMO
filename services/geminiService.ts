import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Edits an image using Gemini 2.5 Flash Image based on a text prompt.
 * 
 * @param base64Image The source image in base64 format (no data URI prefix preferred, but handled).
 * @param mimeType The mime type of the image (e.g., 'image/png').
 * @param prompt The user's editing instruction.
 * @returns The generated image as a base64 string.
 */
export const editImageWithGemini = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  try {
    // Clean base64 string if it contains the data header
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: cleanBase64
            }
          },
          {
            text: prompt
          }
        ]
      }
    });

    // Extract image from response
    // The model typically returns text or inlineData. For image editing/generation, we look for inlineData.
    // If the model decides to only talk back without an image, we handle that.
    
    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No response from Gemini.");
    }

    const parts = candidates[0].content.parts;
    
    // Find the part that contains the image
    const imagePart = parts.find(p => p.inlineData);

    if (imagePart && imagePart.inlineData) {
      return imagePart.inlineData.data;
    } 

    // If no image is found, maybe it returned text explaining why
    const textPart = parts.find(p => p.text);
    if (textPart && textPart.text) {
        console.warn("Gemini returned text instead of image:", textPart.text);
        throw new Error("Gemini could not generate an image. Reason: " + textPart.text);
    }

    throw new Error("No valid image data returned.");

  } catch (error) {
    console.error("Gemini Image Edit Error:", error);
    throw error;
  }
};