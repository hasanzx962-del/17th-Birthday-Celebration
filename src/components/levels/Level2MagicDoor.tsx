import React, { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { DOOR_MESSAGE, PERSON } from '../../data/birthdayContent';
import { GoldenKeySvg } from '../VectorIcons';

interface Level2MagicDoorProps {
  onUnlockClickSound: () => void;
  onDoorOpened: () => void;
  onNext: () => void;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
}

export const Level2MagicDoor: React.FC<Level2MagicDoorProps> = ({
  onUnlockClickSound,
  onDoorOpened,
  onNext,
}) => {
  const [turningKey, setTurningKey] = useState(false);
  const [opened, setOpened] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<BurstParticle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.floor(160 * dpr);
      canvas.height = Math.floor(160 * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, 160, 160);
      const list = particlesRef.current;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.025;
        if (p.alpha <= 0.02) {
          list.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = '#FFE08A';
        ctx.shadowBlur = 9;
        ctx.shadowColor = '#F5B942';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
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

  const spawnSparkleBurst = () => {
    for (let i = 0; i < 20; i++) {
      const angle = (Math.PI * 2 * i) / 20 + Math.random() * 0.25;
      const speed = 1.6 + Math.random() * 2.2;
      particlesRef.current.push({
        x: 80,
        y: 80,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        size: 1.6 + Math.random() * 1.8,
      });
    }
  };

  const handleOpen = () => {
    if (opened || turningKey) return;
    setTurningKey(true);
    spawnSparkleBurst();
    onUnlockClickSound();

    // Key turns in lock briefly, then rose-gold portal swings open
    window.setTimeout(() => {
      setOpened(true);
      onDoorOpened();
    }, 340);
  };

  return (
    <section className="flex flex-col items-center justify-center h-full min-h-0 w-full px-3 sm:px-6 py-1.5 text-center overflow-hidden">
      <div className="w-full max-w-[min(92vw,38rem)] h-full min-h-0 flex flex-col items-center justify-center gap-1.5 sm:gap-2">
        <div className="shrink-0">
          <p className="text-[11px] sm:text-sm text-rose-200/85 mb-0.5">
            Level 2 · 17th Portal
          </p>
          <h2 className="font-display text-[clamp(1.3rem,1.05rem+1.1vw,2.3rem)] font-semibold text-amber-100 title-glow leading-tight">
            17th Portal
          </h2>
        </div>

        {/* Rose-Gold Magical Portal Archway */}
        <div className="relative my-0.5 flex items-center justify-center shrink-0">
          <div
            className={`absolute inset-0 rounded-t-full blur-2xl transition-all duration-700 pointer-events-none ${
              opened ? 'bg-amber-300/45 scale-125' : 'bg-rose-400/30 scale-105 animate-glow-pulse-slow'
            }`}
          />

          <button
            type="button"
            onClick={handleOpen}
            disabled={opened}
            aria-label={opened ? '17th Portal opened' : 'Click to Unlock 17th Portal'}
            className={`group relative rounded-t-[7rem] rounded-b-2xl p-1.5 sm:p-2 bg-gradient-to-b from-rose-300/55 via-amber-200/40 to-purple-500/35 border glass-glow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 cursor-pointer disabled:cursor-default transition-all duration-500 ${
              opened
                ? 'w-[clamp(6.2rem,14dvh,9.5rem)] h-[clamp(8rem,18dvh,12.5rem)]'
                : 'w-[clamp(10rem,25dvh,14.5rem)] h-[clamp(13.5rem,35dvh,19.5rem)]'
            }`}
            style={{ perspective: '950px' }}
          >
            {/* Inner Warm Light Revealed Behind Portal */}
            <div className="w-full h-full rounded-t-[6.4rem] rounded-b-xl bg-gradient-to-b from-amber-100 via-pink-200 to-rose-300 flex flex-col items-center justify-center p-2 sm:p-4 overflow-hidden relative">
              <div
                className={`transition-all duration-700 flex flex-col items-center ${
                  opened ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                }`}
              >
                <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600 mb-1 animate-pulse" />
                <p className="font-display text-sm sm:text-xl font-bold text-[#3a123f]">
                  Sweet {PERSON.age}
                </p>
                <p className="font-display italic text-xs sm:text-sm text-[#6b1d5c] mt-0.5">
                  {PERSON.shortName}
                </p>
              </div>
            </div>

            {/* Swinging Rose-Gold Portal Door */}
            <div
              className="absolute inset-2 rounded-t-[6.4rem] rounded-b-xl bg-gradient-to-b from-[#3d1c5e] via-[#2b1447] to-[#1d0d33] border border-rose-200/45 flex flex-col items-center justify-center transition-transform duration-1000 ease-out shadow-2xl"
              style={{
                transformOrigin: 'left center',
                transform: opened ? 'rotateY(-112deg)' : 'rotateY(0deg)',
                backfaceVisibility: 'hidden',
              }}
            >
              <div className="w-[78%] h-[82%] rounded-t-[4.8rem] rounded-b-lg border border-amber-200/35 flex flex-col items-center justify-center relative gap-3 px-2">
                {/* Circular Key Badge with Pulsing Glow, Sparkle Ring & Tilted Golden Key */}
                <div className="relative flex items-center justify-center">
                  <canvas
                    ref={canvasRef}
                    aria-hidden="true"
                    className="absolute -inset-9 w-40 h-40 pointer-events-none z-20"
                  />
                  {/* Soft pulsing golden glow */}
                  <span
                    aria-hidden="true"
                    className="absolute w-20 h-20 rounded-full bg-amber-300/30 blur-md animate-glow-pulse-slow pointer-events-none"
                  />
                  {/* Slowly rotating ring of tiny twinkling SVG sparkles */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    className="absolute w-24 h-24 text-amber-200/80 animate-ring-spin pointer-events-none"
                  >
                    <circle cx="50" cy="6" r="1.8" fill="currentColor" />
                    <circle cx="88" cy="30" r="1.4" fill="currentColor" opacity="0.8" />
                    <circle cx="92" cy="66" r="1.8" fill="currentColor" />
                    <circle cx="50" cy="94" r="1.5" fill="currentColor" opacity="0.85" />
                    <circle cx="10" cy="64" r="1.7" fill="currentColor" />
                    <circle cx="14" cy="28" r="1.4" fill="currentColor" opacity="0.8" />
                  </svg>

                  {/* Circular Glass Badge */}
                  <div className="relative z-10 w-[clamp(4rem,3.8rem+1vw,5rem)] h-[clamp(4rem,3.8rem+1vw,5rem)] rounded-full bg-[#24103a]/90 border border-amber-200/50 shadow-[0_0_24px_rgba(245,185,66,0.35)] flex items-center justify-center overflow-hidden p-2.5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 w-1/2 h-[160%] bg-gradient-to-r from-transparent via-amber-100/35 to-transparent animate-key-shimmer pointer-events-none"
                    />
                    <span className="inline-flex items-center justify-center animate-key-hang group-hover:scale-110 transition-transform">
                      <GoldenKeySvg
                        tilted={true}
                        turning={turningKey}
                        className="w-[clamp(2.2rem,2rem+0.8vw,3rem)] h-[clamp(2.2rem,2rem+0.8vw,3rem)]"
                      />
                    </span>
                  </div>
                </div>

                <span className="text-xs sm:text-sm font-medium tracking-wide text-amber-100 title-glow">
                  Click to Unlock
                </span>

                {/* Glowing Handle */}
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-amber-300 shadow-[0_0_14px_rgba(251,191,36,0.95)]" />
              </div>
            </div>
          </button>
        </div>

        {!opened ? (
          <p className="font-bn text-xs sm:text-sm text-pink-100/85 mt-1 shrink-0">
            সোনালি চাবিওয়ালা জাদুর দরজায় ট্যাপ করে খুলে ফেলো, আয়েশা!
          </p>
        ) : (
          <div className="w-full min-h-0 flex flex-col items-center gap-2 sm:gap-3">
            <div className="w-full max-h-[34dvh] sm:max-h-none overflow-y-auto rounded-3xl bg-white/[0.08] backdrop-blur-xl border glass-glow-card px-4 py-3 sm:px-7 sm:py-5 transition-all duration-500">
              <h3 className="font-bn text-base sm:text-2xl font-semibold text-amber-200 title-glow mb-1.5">
                {DOOR_MESSAGE.heading}
              </h3>
              <p className="font-bn text-xs sm:text-base text-pink-50/95 leading-relaxed mb-2">
                {DOOR_MESSAGE.body}
              </p>
              <p className="font-bn text-[11px] sm:text-xs text-pink-200/85">
                {DOOR_MESSAGE.subnote}
              </p>
            </div>
            <button
              type="button"
              onClick={onNext}
              className="shrink-0 min-h-[44px] sm:min-h-[46px] px-7 py-2 sm:py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-amber-400 text-white font-semibold text-sm sm:text-base btn-glow-primary hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              Continue to Gift Kingdom
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
