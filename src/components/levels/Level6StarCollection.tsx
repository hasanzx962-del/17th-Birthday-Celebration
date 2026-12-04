import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { STAR_WISHES, toBanglaDigits } from '../../data/birthdayContent';
import { CrescentMoonSvg } from '../VectorIcons';

interface Level6StarCollectionProps {
  onCollectAll: () => void;
  onStarCollect: (count: number) => void;
  onNext: () => void;
}

interface TrailDot {
  x: number;
  y: number;
  alpha: number;
}

interface GoldSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
}

export const Level6StarCollection: React.FC<Level6StarCollectionProps> = ({
  onCollectAll,
  onStarCollect,
  onNext,
}) => {
  const [collectedIds, setCollectedIds] = useState<number[]>([]);
  const [activeMessage, setActiveMessage] = useState<string>(
    'রাতের আকাশের ৫টি উজ্জ্বল তারা ছুঁয়ে সংগ্রহ করো, আয়েশা!'
  );
  const [moonPos, setMoonPos] = useState({ x: 50, y: 46 });

  const skyRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const trailRef = useRef<TrailDot[]>([]);
  const sparksRef = useRef<GoldSpark[]>([]);
  const moonPxRef = useRef({ x: 180, y: 140 });

  // DPR-scaled canvas (capped at 3) for soft gold dotted trail & star collection sparkle burst
  useEffect(() => {
    const canvas = canvasRef.current;
    const sky = skyRef.current;
    if (!canvas || !sky) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = sky.clientWidth;
    let height = sky.clientHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      width = sky.clientWidth;
      height = sky.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);

    let rafId = 0;
    let frameCount = 0;
    const loop = () => {
      frameCount += 1;
      ctx.clearRect(0, 0, width, height);

      if (frameCount % 3 === 0) {
        trailRef.current.push({
          x: moonPxRef.current.x,
          y: moonPxRef.current.y,
          alpha: 0.72,
        });
        if (trailRef.current.length > 18) trailRef.current.shift();
      }

      // Faint soft-gold dotted trail behind the crescent moon
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const trail = trailRef.current;
      for (let i = trail.length - 1; i >= 0; i--) {
        const d = trail[i];
        d.alpha -= 0.025;
        if (d.alpha <= 0.02) {
          trail.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = d.alpha * 0.72;
        ctx.fillStyle = '#F5D77A';
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#F5D77A';
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gold sparkle burst on star collect
      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= 0.028;
        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = '#FFF3C4';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#F5D77A';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
    };
  }, []);

  const updateMoonPosition = (clientX: number, clientY: number) => {
    const sky = skyRef.current;
    if (!sky) return;
    const rect = sky.getBoundingClientRect();
    const px = Math.max(16, Math.min(rect.width - 16, clientX - rect.left));
    const py = Math.max(16, Math.min(rect.height - 16, clientY - rect.top));
    moonPxRef.current = { x: px, y: py };
    setMoonPos({
      x: (px / rect.width) * 100,
      y: (py / rect.height) * 100,
    });
  };

  const spawnStarBurst = (xPct: number, yPct: number) => {
    const sky = skyRef.current;
    if (!sky) return;
    const cx = (xPct / 100) * sky.clientWidth;
    const cy = (yPct / 100) * sky.clientHeight;
    moonPxRef.current = { x: cx, y: cy };
    setMoonPos({ x: xPct, y: yPct });

    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
      const speed = 1.4 + Math.random() * 2.1;
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        size: 1.8 + Math.random() * 1.6,
      });
    }
  };

  const handleStarTap = (id: number, message: string, x: number, y: number) => {
    spawnStarBurst(x, y);
    if (collectedIds.includes(id)) {
      setActiveMessage(message);
      return;
    }
    const next = [...collectedIds, id];
    setCollectedIds(next);
    onStarCollect(next.length);
    setActiveMessage(message);
    if (next.length === STAR_WISHES.length) {
      onCollectAll();
    }
  };

  const allCollected = collectedIds.length === STAR_WISHES.length;

  return (
    <section className="flex flex-col items-center justify-center h-full min-h-0 w-full px-3 sm:px-6 py-1.5 overflow-hidden text-center">
      <div className="w-full max-w-[min(92vw,44rem)] h-full min-h-0 flex flex-col items-center justify-center gap-2 sm:gap-3">
        <div className="shrink-0">
          <p className="font-bn text-xs sm:text-sm text-cyan-200/85 tabular-nums">
            সংগ্রহ করা তারা: {toBanglaDigits(collectedIds.length)} / {toBanglaDigits(STAR_WISHES.length)}
          </p>
          <h2 className="font-display text-[clamp(1.35rem,1.1rem+1.1vw,2.2rem)] font-semibold text-pink-50 title-glow leading-tight">
            Star Collection
          </h2>
        </div>

        {/* Night Sky Constellation Box with Always-Visible Glowing Crescent Moon */}
        <div
          ref={skyRef}
          onPointerMove={(e) => updateMoonPosition(e.clientX, e.clientY)}
          onPointerDown={(e) => updateMoonPosition(e.clientX, e.clientY)}
          className="relative w-full flex-1 min-h-[10rem] max-h-[clamp(12.5rem,34dvh,22rem)] rounded-3xl bg-gradient-to-b from-[#070b24]/90 via-[#101640]/85 to-[#1a113b]/90 border glass-glow-card overflow-hidden touch-none"
        >
          {/* Gold Trail & Sparkle Burst Canvas */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
          />

          {/* Constellation Dashed / Lit Paths */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {STAR_WISHES.map((star, idx) => {
              if (idx === 0) return null;
              const prev = STAR_WISHES[idx - 1];
              const lit =
                collectedIds.includes(star.id) && collectedIds.includes(prev.id);
              return (
                <line
                  key={star.id}
                  x1={prev.x}
                  y1={prev.y}
                  x2={star.x}
                  y2={star.y}
                  stroke={lit ? 'rgba(245, 215, 122, 0.78)' : 'rgba(148, 163, 184, 0.16)'}
                  strokeWidth={lit ? '0.7' : '0.35'}
                  strokeDasharray={lit ? undefined : '1.5 1.5'}
                />
              );
            })}
          </svg>

          {/* Always-Visible Moving Glowing Crescent Moon Follower with Pulsing Aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-150 ease-out"
            style={{ left: `${moonPos.x}%`, top: `${moonPos.y}%` }}
          >
            <span className="absolute -inset-2 rounded-full bg-amber-300/25 blur-md animate-glow-pulse-slow" />
            <div className="relative animate-float-gentle">
              <CrescentMoonSvg className="w-[clamp(2.2rem,2rem+0.9vw,3.4rem)] h-[clamp(2.2rem,2rem+0.9vw,3.4rem)]" />
            </div>
          </div>

          {/* 5 Collectible Glowing Stars */}
          {STAR_WISHES.map((star) => {
            const collected = collectedIds.includes(star.id);
            return (
              <button
                key={star.id}
                type="button"
                onClick={() => handleStarTap(star.id, star.message, star.x, star.y)}
                aria-label={`Collect ${star.name}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 min-w-[54px] min-h-[54px] flex flex-col items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-115 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-full z-30"
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
              >
                <span
                  className={`transition-all duration-500 ${
                    collected
                      ? 'text-[#F5D77A] drop-shadow-[0_0_8px_rgba(255,247,219,0.95)] drop-shadow-[0_0_18px_rgba(245,215,122,0.9)] scale-115'
                      : 'text-[#FFF3C4]/85 drop-shadow-[0_0_12px_rgba(255,243,196,0.75)] animate-sparkle'
                  }`}
                >
                  <svg
                    width={30 * star.size}
                    height={30 * star.size}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2l2.6 7.3H22l-6 4.5 2.3 7.3L12 16.6 5.7 21.1 8 13.8 2 9.3h7.4L12 2z" />
                  </svg>
                </span>
                <span className="text-[10px] sm:text-xs font-medium text-amber-100/85 whitespace-nowrap mt-0.5 flex items-center gap-0.5">
                  {collected && <Check className="w-3 h-3 text-amber-300" />}
                  <span>{star.name}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="shrink-0 w-full rounded-2xl bg-white/[0.08] backdrop-blur-md border glass-glow-card px-3.5 py-2.5 sm:px-4 sm:py-3.5">
          <p className="font-bn text-xs sm:text-base text-amber-100 leading-relaxed">
            {activeMessage}
          </p>
        </div>

        {allCollected && (
          <button
            type="button"
            onClick={onNext}
            className="shrink-0 min-h-[44px] sm:min-h-[46px] px-7 py-2 sm:py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 text-white font-semibold text-sm sm:text-base btn-glow-primary hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            Continue to Treasure Chest
          </button>
        )}
      </div>
    </section>
  );
};
