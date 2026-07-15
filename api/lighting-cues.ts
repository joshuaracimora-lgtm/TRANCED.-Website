import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI, Type } from '@google/genai';

/**
 * Serverless route: POST /api/lighting-cues
 *
 * Body: { mood: string }
 * Returns: LightingCue JSON
 *
 * The Gemini API key lives in the Vercel environment (GEMINI_API_KEY)
 * and is never sent to the browser.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('GEMINI_API_KEY is not configured');
    return res.status(500).json({ error: 'AI service not configured' });
  }

  const { mood } = req.body ?? {};
  if (typeof mood !== 'string' || !mood.trim()) {
    return res.status(400).json({ error: 'mood is required' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a lighting cue concept for a live event with this mood: ${mood}. Be specific and creative.`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            colorPalette: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Hex codes for the suggested color palette (4-6 colors)',
            },
            intensity: {
              type: Type.STRING,
              description: 'Intensity description (e.g., "70-100% with strobes")',
            },
            movementType: {
              type: Type.STRING,
              description: 'Style of fixture movement (e.g., "Sweeping pans, fast strobes")',
            },
            equipmentSuggested: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Specific fixtures and gear to use',
            },
            vibeDescription: {
              type: Type.STRING,
              description: 'A professional one-sentence summary of the visual atmosphere',
            },
          },
          required: [
            'colorPalette',
            'intensity',
            'movementType',
            'equipmentSuggested',
            'vibeDescription',
          ],
        },
      },
    });

    const text = response.text;
    if (!text) {
      return res.status(502).json({ error: 'Empty response from AI' });
    }

    const parsed = JSON.parse(text);
    return res.status(200).json(parsed);
  } catch (err) {
    console.error('Gemini API error:', err);
    return res.status(500).json({ error: 'AI generation failed' });
  }
}
