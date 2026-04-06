import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const SYSTEM_PROMPT = `You are SafeSpeak AI, an expert cyberbullying detection system.
Analyze the provided chat text or images and detect cyberbullying patterns:
- insults
- threats
- harassment
- humiliation

Distinguish between jokes and real harm.
Identify if the user is likely the victim or possibly aggressive.

Output ONLY valid JSON matching this schema exactly, nothing else:
{
  "risk": "low" | "medium" | "high",
  "score": 0,
  "summary": "short explanation",
  "flags": [
    { "text": "flagged message snippet", "reason": "why it was flagged" }
  ],
  "suggestions": ["suggestion 1", "suggestion 2"]
}

Rules:
- No extreme claims.
- No legal conclusions.
- Output ONLY JSON.`

export async function analyzeContent(text: string | null, images: File[], contextRole: string) {
  const parts: any[] = [];
  
  if (text) {
    parts.push(text);
  }

  for (const img of images) {
    const bytes = await img.arrayBuffer();
    const buffer = Buffer.from(bytes);
    parts.push({
      inlineData: {
        data: buffer.toString('base64'),
        mimeType: img.type,
      },
    });
  }

  if (contextRole && contextRole !== 'unsure') {
    parts.push(`Additional context: the user uploading this is the ${contextRole}.`);
  }
  
  parts.push("Please analyze the chat according to the system prompt rules and return JSON.");

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: parts,
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: 'application/json',
    }
  });

  const rawJson = response.text || "{}";
  return JSON.parse(rawJson);
}
