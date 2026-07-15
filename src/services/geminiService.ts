import type { LightingCue } from '../types';

/**
 * Calls the /api/lighting-cues serverless function.
 * The API key stays on the server — the browser only sees this endpoint.
 *
 * In local dev with `vite dev`, this works on Vercel/Netlify deployments
 * or via `vercel dev` locally. For pure `vite dev` without serverless,
 * see README for the dev proxy setup.
 */
export const getAILightingCues = async (mood: string): Promise<LightingCue> => {
  const response = await fetch('/api/lighting-cues', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mood }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new Error(`AI request failed (${response.status}): ${errorText}`);
  }

  return (await response.json()) as LightingCue;
};

// Re-export type for convenience
export type { LightingCue };
