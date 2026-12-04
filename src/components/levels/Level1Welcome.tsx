import React, { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PERSON } from '../../data/birthdayContent';
import { GoldenKeySvg } from '../VectorIcons';

interface Level1WelcomeProps {
  onStart: () => void;
  onSecretMoonFound: () => void;
}

interface BurstSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
}

export const Level1Welcome: React.FC<Level1WelcomeProps> = ({
  onStart,
  onSecretMoonFound,
}) => {
  const [moonNoteOpen, setMoonNoteOpen] = useState(false);
  const [keyHovered, setKeyHovered] = useState(false);
  const sparkCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<BurstSpark[]>([]);

  const triggerKeyBurst = () => {
    setKeyHovered(true);
    for (let i = 0; i < 14; i++) {
      const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.2;
      const speed = 1.2 + Math.random() * 1.8;
      sparksRef.current.push({
        x: 64,
        y: 64,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        size: 1.5 + Math.random() * 1.5,
      });
    }
    window.setTimeout(() => setKeyHovered(false), 450);
  };

  useEffect(() => {
    const canvas = sparkCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.floor(128 * dpr);
      canvas.height = Math.floor(128 * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, 128, 128);
      const list = sparksRef.current;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = list.length - 1; i >= 0; i--) {
        const s = list[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= 0.032;
        if (s.alpha <= 0.02) {
          list.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = '#FFE08A';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#F5B942';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
    };
  }, []);

  const handleMoonTap = () => {
    setMoonNoteOpen((prev) => !prev);
    onSecretMoonFound();
  };

  return (
    <section className="relative flex flex-col items-center justify-center h-full min-h-0 w-full px-3 sm:px-6 py-1.5 text-center overflow-hidden">
      {/* Decorative Vector Butterflies & Balloons with Layered Soft Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hidden sm:block absolute left-[8%] top-[18%] animate-float-slow opacity-80 drop-shadow-[0_0_14px_rgba(244,114,182,0.5)]">
          <svg width="46" height="72" viewBox="0 0 46 72">
            <path d="M23 48 Q21 59 24 70" stroke="rgba(255,255,255,0.4)" fill="none" strokeWidth="1.3" />
            <ellipse cx="23" cy="24" rx="18" ry="22" fill="#f472b6" />
            <ellipse cx="17" cy="17" rx="4" ry="8" fill="rgba(255,255,255,0.35)" transform="rotate(-20 17 17)" />
          </svg>
        </div>
        <div
          className="hidden sm:block absolute right-[10%] top-[22%] animate-float-slow opacity-80 drop-shadow-[0_0_14px_rgba(192,132,252,0.5)]"
          style={{ animationDelay: '-1.6s' }}
        >
          <svg width="44" height="70" viewBox="0 0 46 72">
            <path d="M23 48 Q25 59 22 70" stroke="rgba(255,255,255,0.4)" fill="none" strokeWidth="1.3" />
            <ellipse cx="23" cy="24" rx="17" ry="21" fill="#c084fc" />
            <ellipse cx="17" cy="17" rx="4" ry="7" fill="rgba(255,255,255,0.35)" transform="rotate(-20 17 17)" />
          </svg>
        </div>
        <div className="absolute right-[12%] bottom-[16%] animate-float-gentle opacity-85 drop-shadow-[0_0_10px_rgba(244,114,182,0.55)]">
          <svg width="36" height="30" viewBox="0 0 40 34">
            <g className="animate-wing">
              <ellipse cx="12" cy="12" rx="10" ry="8" fill="#f9a8d4" opacity="0.85" />
              <ellipse cx="28" cy="12" rx="10" ry="8" fill="#f472b6" opacity="0.85" />
              <ellipse cx="14" cy="22" rx="7" ry="6" fill="#fbcfe8" opacity="0.8" />
              <ellipse cx="26" cy="22" rx="7" ry="6" fill="#f9a8d4" opacity="0.8" />
            </g>
            <rect x="19" y="8" width="2.2" height="17" rx="1" fill="#fde68a" />
          </svg>
        </div>
      </div>

      {/* Main Hero Glass Card — guaranteed 360x640 phone fit without scrolling */}
      <div className="relative z-10 w-full max-w-[min(92vw,44rem)] max-h-full overflow-y-auto rounded-3xl bg-white/[0.06] backdrop-blur-xl border glass-glow-card px-4 py-3.5 sm:px-10 sm:py-7 flex flex-col items-center">
        {/* Secret Easter Egg Sparkle Button (>=44px tap target) */}
        <button
          type="button"
          onClick={handleMoonTap}
          title="একটি গোপন বার্তা"
          aria-label="Secret birthday star"
          className="absolute top-3 right-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-amber-200/80 hover:text-amber-200 hover:bg-white/10 btn-glow-soft transition-all cursor-pointer"
        >
          <Sparkles className="w-5 h-5" />
        </button>

        {/* Rounded Purple Square Container with 4K Golden Key SVG */}
        <div className="relative mb-2.5 sm:mb-4 flex items-center justify-center shrink-0">
          {/* Soft Pulsing Golden Glow Behind (3.6s pulse, transform + opacity only) */}
          <div
            aria-hidden="true"
            className="absolute w-24 h-24 rounded-3xl bg-amber-300/25 blur-xl animate-glow-pulse-slow pointer-events-none"
          />
          {/* DPR-aware Sparkle Burst Canvas */}
          <canvas
            ref={sparkCanvasRef}
            aria-hidden="true"
            className="absolute -inset-6 w-32 h-32 pointer-events-none z-20"
          />
          {/* Tiny Twinkling SVG Sparkles */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="absolute -top-2 -left-2 w-4 h-4 text-[#FFE08A] animate-sparkle pointer-events-none drop-shadow-[0_0_6px_rgba(255,224,138,0.85)]"
            fill="currentColor"
          >
            <path d="M12 1l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="absolute -bottom-1.5 -right-2 w-3.5 h-3.5 text-[#F5B942] animate-sparkle pointer-events-none drop-shadow-[0_0_6px_rgba(245,185,66,0.85)]"
            style={{ animationDelay: '0.9s' }}
            fill="currentColor"
          >
            <path d="M12 1l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7z" />
          </svg>

          <button
            type="button"
            onClick={triggerKeyBurst}
            onMouseEnter={triggerKeyBurst}
            aria-label="Golden birthday key"
            className="relative z-10 w-[clamp(3.8rem,3.6rem+1.1vw,5.25rem)] h-[clamp(3.8rem,3.6rem+1.1vw,5.25rem)] rounded-2xl bg-[#27133e]/88 border border-amber-300/40 shadow-[0_0_24px_rgba(245,185,66,0.28),inset_0_1px_1px_rgba(255,255,255,0.22)] flex items-center justify-center overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 p-2.5 sm:p-3"
          >
            {/* Shimmer Sweep */}
            <span
              aria-hidden="true"
              className="absolute inset-0 w-1/2 h-[160%] bg-gradient-to-r from-transparent via-amber-100/30 to-transparent animate-key-shimmer pointer-events-none"
            />
            <span
              className={`inline-flex items-center justify-center transition-transform duration-300 ${
                keyHovered ? 'rotate-12 scale-110' : 'animate-key-hang'
              }`}
            >
              <GoldenKeySvg className="w-[clamp(2.2rem,2rem+0.9vw,3.3rem)] h-[clamp(2.2rem,2rem+0.9vw,3.3rem)]" />
            </span>
          </button>
        </div>

        <p className="text-[11px] sm:text-sm font-medium tracking-wider uppercase text-amber-200/85 mb-1.5 sm:mb-2.5">
          A Magical 17th Birthday Adventure · Created by {PERSON.creator}
        </p>

        <h1 className="font-display text-[clamp(1.55rem,1.25rem+1.9vw,3.3rem)] font-semibold leading-[1.12] tracking-tight text-balance mb-1.5 sm:mb-2.5 title-glow">
          <span className="block text-pink-100">Happy 17th Birthday,</span>
          <span className="block mt-0.5 sm:mt-1 italic bg-gradient-to-r from-pink-200 via-amber-200 to-fuchsia-200 bg-clip-text text-transparent">
            {PERSON.fullName}
          </span>
        </h1>

        <p className="font-display italic text-sm sm:text-lg text-amber-200/90 mb-2 sm:mb-3.5">
          — Our dearest {PERSON.nickname} —
        </p>

        <p className="font-bn text-xs sm:text-base text-pink-50/92 leading-relaxed max-w-lg mx-auto mb-3.5 sm:mb-6">
          আজ তোমার মিষ্টি ১৭তম জন্মদিন, আয়েশা! তোমার জন্য ভালোবাসা, হাসি আর জাদুতে ভরা ১১টি ছোট্ট
          চমকের একটা গল্প সাজানো হয়েছে। শুরু করতে তৈরি তো?
        </p>

        {moonNoteOpen && (
          <div className="mb-3 mx-auto max-w-md rounded-2xl bg-amber-300/10 border border-amber-200/35 px-3.5 py-2 text-xs sm:text-sm font-bn text-amber-100 shadow-[0_0_16px_rgba(245,185,66,0.2)]">
            তানজিমের গোপন বার্তা: তুমি শুধু ১৭ বছরের মিষ্টি মেয়ে নও, তুমি আমাদের সবার অনেক গর্ব আর আনন্দের কারণ, মিউ!
          </div>
        )}

        <div className="flex flex-col items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onStart}
            className="group relative min-h-[46px] sm:min-h-[52px] px-7 sm:px-8 py-2.5 sm:py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 text-white font-semibold text-sm sm:text-lg btn-glow-primary hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
              Start the Surprise
            </span>
          </button>
          <span className="font-bn text-[11px] sm:text-xs text-pink-200/80">
            শুরু করতে বোতামে ট্যাপ করো, মিষ্টি সুরও বেজে উঠবে
          </span>
        </div>
      </div>
    </section>
  );
};
