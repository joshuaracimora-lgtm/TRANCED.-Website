import React, { useState, useEffect } from 'react';
import { ArrowRight, Zap, Radio, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [currentHeader, setCurrentHeader] = useState(0);

  const headers = [
    { line1: 'LIVE PRODUCTION', line2: 'PERFECTED.' },
    { line1: 'CRAFT YOUR', line2: 'EXPERIENCE.' },
    { line1: 'BECOME', line2: 'TRANCED.' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeader((prev) => (prev + 1) % headers.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [headers.length]);

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 px-6 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-white/[0.02] blur-[150px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative flex flex-col justify-center">
            <span className="text-[10px] font-black tracking-[0.4em] text-zinc-600 uppercase mb-6 block">
              CORE_SYSTEM
            </span>

            {/* Header Transition Container */}
            <div className="relative h-[150px] md:h-[190px] mb-5 overflow-visible">
              {headers.map((header, index) => {
                let status = 'header-hidden-right';
                if (index === currentHeader) status = 'header-active';
                else if (
                  index < currentHeader ||
                  (currentHeader === 0 && index === headers.length - 1)
                ) {
                  status = 'header-hidden-left';
                }

                return (
                  <h1
                    key={index}
                    className={`header-item text-6xl md:text-[5.5rem] font-black tracking-tighter uppercase leading-[0.85] ${status}`}
                  >
                    <span className="text-zinc-500 block mb-2">
                      {header.line1}
                    </span>
                    <span className="text-white block">{header.line2}</span>
                  </h1>
                );
              })}
            </div>

            {/* Static Content */}
            <div className="relative z-10">
              <p className="text-lg text-zinc-400 max-w-xl font-light leading-relaxed mb-10">
                TRANCED. provides professional-grade lighting, sound, and
                staging for events that demand high-performance execution and
                creative vision.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <Link
                  to="/rentals"
                  className="border border-white/20 bg-transparent text-white px-12 py-5 text-[10px] font-black tracking-[0.2em] flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 uppercase group"
                >
                  VIEW RENTALS{' '}
                  <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="border border-white/20 bg-transparent text-white px-12 py-5 text-[10px] font-black tracking-[0.2em] flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 uppercase group"
                >
                  OUR PROJECTS{' '}
                  <ArrowRight className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md aspect-square bg-zinc-950 border border-white/5 flex items-center justify-center p-16 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.03] to-transparent opacity-100"></div>
              {/* Hero logo also spins, but slower for elegance */}
              <img
                src="/logo.png"
                alt="TRANCED Logo"
                className="w-full h-auto opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 object-contain tranced-logo-spin-slow"
              />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-white/20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-40 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="space-y-8 group">
              <div className="w-14 h-14 bg-zinc-950 flex items-center justify-center border border-white/5 group-hover:border-white/20 transition-all">
                <Zap className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-black uppercase tracking-[0.2em]">
                  Lighting Design
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed font-light group-hover:text-zinc-400 transition-colors">
                  From simple washes to complex moving head arrays and custom
                  DMX programming for high-impact visual experiences.
                </p>
              </div>
            </div>
            <div className="space-y-8 group">
              <div className="w-14 h-14 bg-zinc-950 flex items-center justify-center border border-white/5 group-hover:border-white/20 transition-all">
                <Radio className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-black uppercase tracking-[0.2em]">
                  Sound Engineering
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed font-light group-hover:text-zinc-400 transition-colors">
                  Professional audio reinforcement featuring top-tier speakers
                  and mixing consoles for crystal clear sonic delivery.
                </p>
              </div>
            </div>
            <div className="space-y-8 group">
              <div className="w-14 h-14 bg-zinc-950 flex items-center justify-center border border-white/5 group-hover:border-white/20 transition-all">
                <Shield className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-black uppercase tracking-[0.2em]">
                  Reliable Staging
                </h3>
                <p className="text-zinc-600 text-sm leading-relaxed font-light group-hover:text-zinc-400 transition-colors">
                  Heavy-duty trussing and structural solutions engineered for
                  safety and aesthetic professional presentation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
