
import { GoogleGenAI, Type } from "@google/genai";
import { MediaType, AnalysisResult, GroundingSource } from "../types";

const PROMPT_MAP: Record<MediaType, string> = {
  [MediaType.TEXT]: `Analyze the provided content (text or screenshot of news) for signs of misinformation or "fake news". 
  This system provides full forensic support for English, Hindi (हिन्दी), Gujarati (ગુજરાતી), and Bengali (বাংলা).
  
  Instructions:
  1. If the input is an image/screenshot, perform high-precision OCR to extract text in any of the supported languages.
  2. Evaluate linguistic patterns, biased language, lack of citations, and logical fallacies specific to the detected language.
  3. Cross-reference the claims with trusted news sources such as Reuters, bbc.com, thehindu.com, ndtv.com, and ani.com. 
  4. Specifically look for regional misinformation trends common in South Asian media.
  5. IMPORTANT: You MUST provide the "explanation" (Executive Forensic Summary) in the EXACT same language as the input content (e.g., if input is Hindi, summary must be Hindi).
  6. Verify if the primary claims are supported by verified reporting from these trusted domains.`,
  
  [MediaType.IMAGE]: `Act as a senior digital forensics expert. Analyze this image for signs of AI generation or high-fidelity manipulation. 
  Look for: irregular shadows, warping in background textures, inconsistent lighting, anatomical errors, and GAN-specific artifacts.`,
  
  [MediaType.VIDEO]: `Act as a world-class deepfake detection specialist. Analyze the provided frames for signs of face-swapping or generative video manipulation.`,
  
  [MediaType.AUDIO]: `Analyze this audio sample for signs of voice cloning or speech synthesis. Expose cloned voice signatures.`
};

export const analyzeMedia = async (
  type: MediaType,
  content: string,
  mimeType?: string
): Promise<AnalysisResult> => {
  // Always initialize GoogleGenAI with the API key from process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `You are a world-class AI Forensics Expert specializing in multilingual misinformation detection.
  You support English, Hindi, Gujarati, and Bengali.
  Your analysis is rigorous, objective, and technical. 
  
  Rules for Output:
  - ALWAYS return a JSON object.
  - explanation: Provide a concise Executive Forensic Summary. MANDATORY: The summary MUST be in the same language as the input content.
  - isAuthentic: boolean
  - confidenceScore: number (0-100)
  - detectedAnomalies: string[] (technical flaws, in English)
  - forensicInsights: string[] (analytical observations, in English)
  - manipulationType: string (e.g., "Face Swap", "Generative Text", "None")
  - proofData: object { highlightedRegions: string[], visualArtifactDescription: string }`;

  const parts: any[] = [{ text: PROMPT_MAP[type] }];
  
  const isImageInTextMode = type === MediaType.TEXT && content.startsWith('data:image');

  if (type === MediaType.TEXT && !isImageInTextMode) {
    parts.push({ text: `Source Content: ${content}` });
  } else {
    // Handling images, videos, audio, or screenshot in text mode
    parts.push({
      inlineData: {
        data: content.split(',')[1] || content,
        mimeType: mimeType || 'image/png'
      }
    });
  }

  const config: any = {
    systemInstruction,
    responseMimeType: 'application/json',
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        isAuthentic: { type: Type.BOOLEAN },
        confidenceScore: { type: Type.NUMBER },
        explanation: { type: Type.STRING },
        detectedAnomalies: { type: Type.ARRAY, items: { type: Type.STRING } },
        forensicInsights: { type: Type.ARRAY, items: { type: Type.STRING } },
        manipulationType: { type: Type.STRING },
        proofData: {
          type: Type.OBJECT,
          properties: {
            highlightedRegions: { type: Type.ARRAY, items: { type: Type.STRING } },
            visualArtifactDescription: { type: Type.STRING }
          }
        }
      },
      required: ['isAuthentic', 'confidenceScore', 'explanation', 'detectedAnomalies', 'forensicInsights', 'manipulationType']
    }
  };

  // Only use googleSearch for Text to verify news
  if (type === MediaType.TEXT) {
    config.tools = [{ googleSearch: {} }];
  }

  // Using gemini-3-pro-preview for complex forensic reasoning tasks as per guidelines
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: { parts },
    config
  });

  // Extract the text output from GenerateContentResponse using the .text property
  const text = response.text;
  const result = JSON.parse(text || '{}');
  
  // Extract grounding sources from groundingMetadata if they exist
  const groundingSources: GroundingSource[] = [];
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (chunks) {
    chunks.forEach((chunk: any) => {
      if (chunk.web && chunk.web.uri) {
        groundingSources.push({
          title: chunk.web.title || chunk.web.uri,
          uri: chunk.web.uri
        });
      }
    });
  }

  // Filter unique sources to avoid duplicate links in the UI
  const uniqueSources = Array.from(new Map(groundingSources.map(s => [s.uri, s])).values());

  return { ...result, type, groundingSources: uniqueSources };
};
