import React, { useEffect, useRef, useState } from 'react';
import { BUTTERFLY_MESSAGES, toBanglaDigits } from '../../data/birthdayContent';

interface Level4ButterflyChallengeProps {
  onCatch: (count: number) => void;
  onFireworkPop: () => void;
  onComplete: () => void;
  onNext: () => void;
}

interface ButterflySprite {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  colorA: string;
  colorB: string;
  scale: number;
  popping?: boolean;
}

interface MiniRocket {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  progress: number;
  color: string;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  size: number;
  decay: number;
}

const TARGET_CATCHES = 7;

const BUTTERFLY_COLORS: Array<[string, string]> = [
  ['#f472b6', '#fbcfe8'],
  ['#c084fc', '#e9d5ff'],
  ['#fbbf24', '#fef08a'],
  ['#22d3ee', '#cffafe'],
  ['#fb7185', '#fecdd3'],
  ['#34d399', '#a7f3d0'],
];

const FIREWORK_COLORS = ['#f472b6', '#c084fc', '#fbbf24', '#22d3ee'];

const createButterfly = (id: number): ButterflySprite => {
  const [colorA, colorB] = BUTTERFLY_COLORS[id % BUTTERFLY_COLORS.length];
  return {
    id,
    x: 12 + Math.random() * 74,
    y: 16 + Math.random() * 66,
    vx: (Math.random() > 0.5 ? 1 : -1) * (0.26 + Math.random() * 0.25),
    vy: (Math.random() > 0.5 ? 1 : -1) * (0.2 + Math.random() * 0.22),
    colorA,
    colorB,
    scale: 0.95 + Math.random() * 0.25,
    popping: false,
  };
};

export const Level4ButterflyChallenge: React.FC<Level4ButterflyChallengeProps> = ({
  onCatch,
  onFireworkPop,
  onComplete,
  onNext,
}) => {
  const [butterflies, setButterflies] = useState<ButterflySprite[]>(() =>
    Array.from({ length: 6 }, (_, i) => createButterfly(i + 1))
  );
  const [caughtCount, setCaughtCount] = useState(0);
  const [latestMessage, setLatestMessage] = useState<string>(
    'উড়ে বেড়ানো প্রজাপতিগুলোতে ট্যাপ করে ধরো, দেখো কী সুন্দর আতশবাজি ফোটে!'
  );

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rocketsRef = useRef<MiniRocket[]>([]);
  const particlesRef = useRef<FireworkParticle[]>([]);
  const nextIdRef = useRef(10);
  const onFireworkPopRef = useRef(onFireworkPop);
  onFireworkPopRef.current = onFireworkPop;

  // Smooth butterfly flight loop
  useEffect(() => {
    const interval = window.setInterval(() => {
      setButterflies((prev) =>
        prev.map((b) => {
          if (b.popping) return b;
          let nx = b.x + b.vx;
          let ny = b.y + b.vy;
          let nvx = b.vx;
          let nvy = b.vy;
          if (nx < 8 || nx > 88) {
            nvx = -nvx;
            nx = Math.max(8, Math.min(88, nx));
          }
          if (ny < 12 || ny > 84) {
            nvy = -nvy;
            ny = Math.max(12, Math.min(84, ny));
          }
          if (Math.random() < 0.04) {
            nvx += (Math.random() - 0.5) * 0.14;
            nvy += (Math.random() - 0.5) * 0.14;
          }
          return { ...b, x: nx, y: ny, vx: nvx, vy: nvy };
        })
      );
    }, 34);
    return () => window.clearInterval(interval);
  }, []);

  // DPR-scaled 60fps Fireworks Canvas inside the Butterfly Arena
  useEffect(() => {
    const canvas = canvasRef.current;
    const arena = arenaRef.current;
    if (!canvas || !arena) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = arena.clientWidth;
    let height = arena.clientHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      width = arena.clientWidth;
      height = arena.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);

    let rafId = 0;
    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      // Update & draw mini rockets (quick upward trail streak -> explosion)
      const rockets = rocketsRef.current;
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.progress += 0.13;
        const t = Math.min(1, r.progress);
        const curX = r.x + (r.targetX - r.x) * t;
        const curY = r.y + (r.targetY - r.y) * t;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.5;
        ctx.shadowBlur = 12;
        ctx.shadowColor = r.color;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.moveTo(curX, curY + 16 * (1 - t * 0.5));
        ctx.lineTo(curX, curY);
        ctx.stroke();
        ctx.restore();

        if (r.progress >= 1) {
          onFireworkPopRef.current();
          const count = 26; // 20-30 sparkling particles
          for (let p = 0; p < count; p++) {
            const angle = (Math.PI * 2 * p) / count + (Math.random() - 0.5) * 0.2;
            const speed = 1.8 + Math.random() * 3.1;
            particlesRef.current.push({
              x: r.targetX,
              y: r.targetY,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              color: FIREWORK_COLORS[(p + i) % FIREWORK_COLORS.length],
              alpha: 1,
              size: 2 + Math.random() * 1.8,
              decay: 0.018 + Math.random() * 0.012,
            });
          }
          rockets.splice(i, 1);
        }
      }

      // Update & draw burst sparks with soft glow & gravity
      const sparks = particlesRef.current;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy = s.vy * 0.96 + 0.065; // soft gravity
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;
        ctx.fillStyle = s.color;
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

  const handleCatch = (butterfly: ButterflySprite) => {
    if (butterfly.popping) return;

    const arena = arenaRef.current;
    if (arena) {
      const targetX = (butterfly.x / 100) * arena.clientWidth;
      const targetY = (butterfly.y / 100) * arena.clientHeight;
      rocketsRef.current.push({
        x: targetX + (Math.random() - 0.5) * 10,
        y: Math.min(arena.clientHeight - 4, targetY + 52),
        targetX,
        targetY,
        progress: 0,
        color: butterfly.colorA,
      });
    }

    const newCount = caughtCount + 1;
    setCaughtCount(newCount);
    onCatch(newCount);
    setLatestMessage(BUTTERFLY_MESSAGES[(newCount - 1) % BUTTERFLY_MESSAGES.length]);

    if (newCount === TARGET_CATCHES) {
      onComplete();
    }

    // Pop/shrink caught butterfly, then replace smoothly
    setButterflies((prev) =>
      prev.map((b) => (b.id === butterfly.id ? { ...b, popping: true } : b))
    );

    const newId = nextIdRef.current;
    nextIdRef.current += 1;

    window.setTimeout(() => {
      setButterflies((prev) => [
        ...prev.filter((b) => b.id !== butterfly.id),
        createButterfly(newId),
      ]);
    }, 220);
  };

  const remaining = Math.max(0, TARGET_CATCHES - caughtCount);
  const goalReached = caughtCount >= TARGET_CATCHES;

  return (
    <section className="flex flex-col items-center justify-center h-full min-h-0 w-full px-3 sm:px-6 py-1.5 overflow-hidden text-center">
      <div className="w-full max-w-[min(92vw,44rem)] h-full min-h-0 flex flex-col items-center justify-center gap-2 sm:gap-3">
        <div className="shrink-0">
          <p className="font-bn text-xs sm:text-sm text-pink-200/85 tabular-nums">
            {goalReached
              ? `মোট ধরা হয়েছে: ${toBanglaDigits(caughtCount)}টা প্রজাপতি`
              : `আরও ${toBanglaDigits(remaining)}টা প্রজাপতি ধরো, তাহলেই পরের ধাপে যাবে!`}
          </p>
          <h2 className="font-display text-[clamp(1.35rem,1.1rem+1.1vw,2.2rem)] font-semibold text-pink-50 title-glow leading-tight">
            Butterfly Challenge
          </h2>
        </div>

        {/* Interactive Flight Arena + DPR-Aware Fireworks Canvas */}
        <div
          ref={arenaRef}
          className="relative w-full flex-1 min-h-[10rem] max-h-[clamp(12.5rem,34dvh,22rem)] rounded-3xl bg-white/[0.05] backdrop-blur-md border glass-glow-card overflow-hidden"
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
          />

          {butterflies.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handleCatch(b)}
              aria-label="Catch flying butterfly"
              className={`absolute -translate-x-1/2 -translate-y-1/2 min-w-[54px] min-h-[54px] flex items-center justify-center cursor-pointer transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 rounded-full z-10 ${
                b.popping ? 'scale-0 opacity-0' : 'hover:scale-110 active:scale-125'
              }`}
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                transform: b.popping
                  ? 'translate(-50%, -50%) scale(0)'
                  : `translate(-50%, -50%) scale(${b.scale})`,
              }}
            >
              <svg width="48" height="40" viewBox="0 0 46 38" className="drop-shadow-[0_0_8px_rgba(244,114,182,0.75)] drop-shadow-[0_0_16px_rgba(255,224,138,0.4)]">
                <g className="animate-wing">
                  <ellipse cx="13" cy="13" rx="11" ry="9" fill={b.colorA} />
                  <ellipse cx="33" cy="13" rx="11" ry="9" fill={b.colorA} />
                  <ellipse cx="15" cy="25" rx="8" ry="6.5" fill={b.colorB} />
                  <ellipse cx="31" cy="25" rx="8" ry="6.5" fill={b.colorB} />
                  <circle cx="12" cy="12" r="2.2" fill="#ffffff" opacity="0.7" />
                  <circle cx="34" cy="12" r="2.2" fill="#ffffff" opacity="0.7" />
                </g>
                <rect x="21.8" y="8" width="2.4" height="20" rx="1.2" fill="#fef3c7" />
                <path d="M22 9 Q19 4 17 5 M24 9 Q27 4 29 5" stroke="#fef3c7" strokeWidth="1.2" fill="none" />
              </svg>
            </button>
          ))}
        </div>

        <div className="shrink-0 w-full rounded-2xl bg-white/[0.08] backdrop-blur-md border glass-glow-card px-3.5 py-2.5 sm:px-4 sm:py-3.5">
          <p className="font-bn text-xs sm:text-base text-pink-50 leading-relaxed">
            {latestMessage}
          </p>
        </div>

        {goalReached && (
          <button
            type="button"
            onClick={onNext}
            className="shrink-0 min-h-[44px] sm:min-h-[46px] px-7 py-2 sm:py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-violet-500 text-white font-semibold text-sm sm:text-base btn-glow-primary hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            Continue to Balloon World
          </button>
        )}
      </div>
    </section>
  );
};
