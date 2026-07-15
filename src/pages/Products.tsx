import React, { useState } from 'react';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { getAILightingCues } from '../services/geminiService';
import type { LightingCue } from '../types';

const AI_Engine_Demo = () => {
  const [mood, setMood] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LightingCue | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!mood.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const cue = await getAILightingCues(mood);
      setResult(cue);
    } catch (err) {
      console.error(err);
      setError('AI Service unavailable. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12">
      <div className="bg-zinc-950 border border-white/5 p-8 md:p-12">
        <div className="max-w-2xl space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight uppercase">
              AI Lighting Engine
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed font-light">
              Describe the atmosphere of your event and our proprietary AI will
              generate a technical lighting concept including color palettes
              and hardware suggestions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="e.g. Neon rave with industrial vibe..."
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleGenerate();
              }}
              className="flex-1 bg-black border border-white/10 px-6 py-4 text-sm focus:outline-none focus:border-white transition-all rounded-none uppercase placeholder:text-zinc-800"
            />
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed px-8 py-4 text-[10px] font-black tracking-widest transition-all flex items-center justify-center uppercase"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4 mr-2" />
              )}
              {loading ? 'Processing...' : 'Generate Cue'}
            </button>
          </div>
          {error && (
            <div className="text-red-400 text-[10px] font-black tracking-widest uppercase flex items-center">
              <AlertCircle className="w-3 h-3 mr-2" /> {error}
            </div>
          )}
        </div>
      </div>

      {result && (
        <div className="grid lg:grid-cols-2 gap-8 fade-in">
          <div className="bg-zinc-900 border border-white/5 p-10 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                Atmosphere Concept
              </h3>
              <p className="text-lg italic text-zinc-300 font-light leading-relaxed">
                "{result.vibeDescription}"
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                Color Palette
              </h3>
              <div className="flex flex-wrap gap-4">
                {result.colorPalette.map((color, i) => (
                  <div
                    key={i}
                    className="flex items-center space-x-3 bg-black/30 px-4 py-2 border border-white/5"
                  >
                    <div
                      className="w-5 h-5 rounded-full"
                      style={{ backgroundColor: color }}
                    ></div>
                    <span className="text-[10px] font-mono text-zinc-400 uppercase">
                      {color}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 border border-white/5 p-10 space-y-8">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                  Intensity
                </h3>
                <p className="text-xl font-bold uppercase">
                  {result.intensity}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                  Movement
                </h3>
                <p className="text-xl font-bold uppercase">
                  {result.movementType}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                Suggested Hardware
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.equipmentSuggested.map((eq, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider"
                  >
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Products: React.FC = () => {
  return (
    <div className="fade-in max-w-7xl mx-auto px-6 pt-48 pb-24">
      <div className="max-w-3xl mb-24 space-y-0">
        <span className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase mb-6 block">
          EXPERIMENTAL_ZONE
        </span>
        <h1 className="text-6xl md:text-[5.5rem] font-black tracking-tighter uppercase leading-[0.85] mb-5 text-white">
          THE LAB.
        </h1>
        <p className="text-lg text-zinc-400 max-w-xl font-light leading-relaxed">
          Innovative technical tools and AI-driven solutions for the next
          generation of live entertainment design.
        </p>
      </div>

      <AI_Engine_Demo />

      <div className="mt-48 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="text-[10px] font-black text-zinc-600 tracking-[0.4em] uppercase">
            Development
          </div>
          <h2 className="text-4xl font-bold tracking-tight uppercase">
            Custom Technical Design
          </h2>
          <p className="text-zinc-500 leading-relaxed font-light">
            We don't just rent gear; we build environments. Our development
            team works on custom software integration and DMX automation to
            push the boundaries of what's possible on stage.
          </p>
          <button className="border-b border-white/20 pb-2 text-[10px] font-black tracking-widest uppercase hover:border-white transition-all">
            Learn About Our Process
          </button>
        </div>
        <div className="aspect-video bg-zinc-950 border border-white/5 flex items-center justify-center p-12">
          {/* Subtle slow spin for ambient brand presence */}
          <img
            src="/logo.png"
            alt="TRANCED Logo"
            className="h-20 w-auto opacity-30 object-contain tranced-logo-spin-slow"
          />
        </div>
      </div>
    </div>
  );
};

export default Products;
