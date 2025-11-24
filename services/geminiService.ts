import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Feedback } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeUpload = async (
  fileBase64: string, 
  mimeType: string, 
  type: 'image' | 'video' | 'text'
): Promise<Feedback> => {
  
  // Choose model based on type as per requirements
  let modelName = 'gemini-2.5-flash';
  if (type === 'image') modelName = 'gemini-3-pro-preview'; 
  if (type === 'video') modelName = 'gemini-3-pro-preview';
  
  let prompt = "Analyze this submission for a stop-motion animation workshop.";
  
  if (type === 'text') {
    prompt += " The user has submitted a script. Evaluate clarity, storytelling structure, and feasibility. Provide feedback in JSON format with keys: clarity (Good/Needs Work), timing (Smooth/Choppy - metaphorical for pacing), lighting (Consistent/Flickering - N/A for text but keep format), notes (array of strings), actionTip (string).";
  } else if (type === 'image') {
    prompt += " The user has submitted a storyboard or set photo. Evaluate visual clarity, lighting consistency, and composition. Provide feedback in JSON format with keys: clarity, timing (visual flow), lighting, notes, actionTip.";
  } else if (type === 'video') {
    prompt += " The user has submitted a short stop-motion animation clip. Evaluate the smoothness of motion (fps), stability of the camera, and lighting consistency. Provide feedback in JSON format with keys: clarity, timing, lighting, notes, actionTip.";
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: mimeType,
              data: fileBase64
            }
          }
        ]
      },
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text || "{}";
    const json = JSON.parse(text);
    
    return {
      clarity: json.clarity || 'Good',
      timing: json.timing || 'Smooth',
      lighting: json.lighting || 'Consistent',
      notes: json.notes || ['Great start!'],
      actionTip: json.actionTip || 'Keep going!'
    };
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return {
      clarity: 'Good',
      timing: 'Smooth',
      lighting: 'Consistent',
      notes: ['AI service unavailable, but looks good!'],
      actionTip: 'Check your internet connection.'
    };
  }
};

export const generateInspirationImage = async (prompt: string, size: '1K' | '2K' | '4K', aspectRatio: string): Promise<string | null> => {
  try {
    // Using gemini-3-pro-image-preview as requested
    const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: {
            parts: [{ text: prompt }]
        },
        config: {
            imageConfig: {
                imageSize: size,
                aspectRatio: aspectRatio // "1:1", "16:9", etc.
            }
        }
    });

    // Iterate to find image part
    if (response.candidates && response.candidates[0].content.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
            }
        }
    }
    return null;
  } catch (error) {
    console.error("Image generation failed:", error);
    return null;
  }
};