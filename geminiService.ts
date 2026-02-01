
import { GoogleGenAI, Type } from "@google/genai";
import { Language } from "./types";

/**
 * Encodes Uint8Array to base64 string for inlineData parts.
 */
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

const LANGUAGE_NAMES: Record<Language, string> = {
  ko: 'Korean',
  en: 'English',
  fr: 'French',
  de: 'German',
  ar: 'Arabic',
  zh: 'Chinese',
  ja: 'Japanese'
};

/**
 * Generates an interpretation for the tarot spread using Gemini 3 Flash
 */
export async function getTarotReading(spreadType: string, cards: { name: string, position: string }[], lang: Language = 'ko') {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const langName = LANGUAGE_NAMES[lang];
  
  let structureInstructions = "";
  if (spreadType === 'celtic') {
    structureInstructions = `Analyze 'The Cross' for current dynamics and 'The Staff' for future/external paths.`;
  } else if (spreadType === 'eitherOr') {
    structureInstructions = `Compare Choice A and Choice B objectively and recommend the better path.`;
  }

  const prompt = `
    You are a professional AI Tarot Master.
    Spread: ${spreadType}
    Cards:
    ${cards.map(c => `- ${c.position}: ${c.name}`).join('\n')}

    ${structureInstructions}

    Return a JSON object with:
    1. 'interpretations' (array of position, cardName, meaning)
    2. 'comprehensiveAnalysis' (a deep combined reading)
    3. 'summary' (one sentence punchy summary)
    
    CRITICAL: ALL TEXT CONTENT MUST BE WRITTEN IN ${langName}. Use a polite and mysterious tone.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          interpretations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                position: { type: Type.STRING },
                cardName: { type: Type.STRING },
                meaning: { type: Type.STRING }
              },
              required: ["position", "cardName", "meaning"]
            }
          },
          crossAnalysis: { type: Type.STRING },
          pillarAnalysis: { type: Type.STRING },
          comparisonAnalysis: { type: Type.STRING },
          comprehensiveAnalysis: { type: Type.STRING },
          summary: { type: Type.STRING }
        },
        required: ["interpretations", "comprehensiveAnalysis", "summary"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
}

/**
 * Generates a mystic daily wisdom quote using Gemini 3 Flash
 */
export async function getDailyWisdom(lang: Language = 'ko') {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const langName = LANGUAGE_NAMES[lang];

  const prompt = `
    You are a Great Sage and Mystic Master.
    Provide one profound, short quote for daily meditation. 
    The quote should be related to Tarot, Kabbalah, Destiny, or Inner Growth.
    It must be poetic and deeply inspiring.
    
    Return a JSON object with:
    1. 'quote': The main wisdom text.
    2. 'author': A title like 'Master of the High Path' or 'Guardian of the Void'.
    
    CRITICAL: ALL TEXT CONTENT MUST BE WRITTEN IN ${langName}.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          quote: { type: Type.STRING },
          author: { type: Type.STRING }
        },
        required: ["quote", "author"]
      }
    }
  });

  return JSON.parse(response.text || '{"quote": "Searching for wisdom in the stars...", "author": "Mystic AI"}');
}

/**
 * Edits a tarot card image using Gemini 2.5 Flash Image.
 */
export async function editTarotImage(imageUrl: string, prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  let base64Data = "";
  let mimeType = "image/jpeg";

  if (imageUrl.startsWith('data:')) {
    const parts = imageUrl.split(',');
    mimeType = parts[0].split(':')[1].split(';')[0];
    base64Data = parts[1];
  } else {
    try {
      const resp = await fetch(imageUrl);
      const blob = await resp.blob();
      mimeType = blob.type;
      const arrayBuffer = await blob.arrayBuffer();
      base64Data = encode(new Uint8Array(arrayBuffer));
    } catch (err) {
      console.error("Error fetching image for transformation:", err);
      throw new Error("Unable to access the original vision for transformation.");
    }
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data: base64Data, mimeType } },
        { text: prompt },
      ],
    },
  });

  const candidates = response.candidates;
  if (candidates && candidates.length > 0) {
    for (const part of candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
  }
  
  throw new Error("The cosmic spirits did not manifest a new vision.");
}
