import React, { useEffect, useState } from 'react';
import { BALLOON_COMPLIMENTS, toBanglaDigits } from '../../data/birthdayContent';

interface Level5BalloonWorldProps {
  onPop: (count: number) => void;
  onNext: () => void;
}

interface BalloonItem {
  id: number;
  x: number;
  y: number;
  speed: number;
  swayOffset: number;
  color: string;
  size: number;
}

const TARGET_POPS = 6;
const BALLOON_COLORS = [
  '#f472b6',
  '#fb7185',
  '#c084fc',
  '#60a5fa',
  '#fbbf24',
  '#34d399',
  '#a78bfa',
];

const spawnBalloon = (id: number, randomY = false): BalloonItem => ({
  id,
  x: 10 + Math.random() * 80,
  y: randomY ? 20 + Math.random() * 75 : 108 + Math.random() * 15,
  speed: 0.34 + Math.random() * 0.28,
  swayOffset: Math.random() * Math.PI * 2,
  color: BALLOON_COLORS[id % BALLOON_COLORS.length],
  size: 46 + (id % 3) * 8,
});

export const Level5BalloonWorld: React.FC<Level5BalloonWorldProps> = ({
  onPop,
  onNext,
}) => {
  const [balloons, setBalloons] = useState<BalloonItem[]>(() =>
    Array.from({ length: 9 }, (_, i) => spawnBalloon(i + 1, true))
  );
  const [poppedCount, setPoppedCount] = useState(0);
  const [compliment, setCompliment] = useState(
    'রঙিন বেলুনগুলোতে ট্যাপ করো আর মিষ্টি কথা পড়ে দেখো!'
  );
  const [nextId, setNextId] = useState(20);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const t = performance.now() * 0.002;
      setBalloons((prev) =>
        prev.map((b) => {
          const ny = b.y - b.speed;
          if (ny < -18) {
            return { ...b, y: 112, x: 10 + Math.random() * 80 };
          }
          return {
            ...b,
            y: ny,
            x: Math.max(8, Math.min(90, b.x + Math.sin(t + b.swayOffset) * 0.14)),
          };
        })
      );
    }, 32);
    return () => window.clearInterval(timer);
  }, []);

  const handlePop = (id: number) => {
    const nextCount = poppedCount + 1;
    setPoppedCount(nextCount);
    onPop(nextCount);
    setCompliment(BALLOON_COMPLIMENTS[(nextCount - 1) % BALLOON_COMPLIMENTS.length]);

    setBalloons((prev) => [
      ...prev.filter((b) => b.id !== id),
      spawnBalloon(nextId, false),
    ]);
    setNextId((n) => n + 1);
  };

  return (
    <section className="flex flex-col items-center justify-center h-full min-h-0 w-full px-3 sm:px-6 py-1.5 overflow-hidden text-center">
      <div className="w-full max-w-[min(92vw,44rem)] h-full min-h-0 flex flex-col items-center justify-center gap-2 sm:gap-3">
        <div className="shrink-0">
          <p className="font-bn text-xs sm:text-sm text-pink-200/85 tabular-nums">
            ফাটানো হয়েছে: {toBanglaDigits(poppedCount)} / {toBanglaDigits(TARGET_POPS)}
          </p>
          <h2 className="font-display text-[clamp(1.35rem,1.1rem+1.1vw,2.2rem)] font-semibold text-pink-50 title-glow leading-tight">
            Balloon World
          </h2>
        </div>

        <div className="relative w-full flex-1 min-h-[10rem] max-h-[clamp(12.5rem,34dvh,22rem)] rounded-3xl bg-white/[0.05] backdrop-blur-md border glass-glow-card overflow-hidden">
          {balloons.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handlePop(b.id)}
              aria-label="Pop floating balloon"
              className="absolute -translate-x-1/2 -translate-y-1/2 min-w-[52px] min-h-[68px] flex items-center justify-center cursor-pointer active:scale-125 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 rounded-full"
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
            >
              <svg width={b.size} height={b.size * 1.45} viewBox="0 0 50 74" className="drop-shadow-[0_0_12px_rgba(244,114,182,0.45)]">
                <path
                  d="M25 50 Q22 62 26 73"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="1.4"
                  fill="none"
                />
                <polygon points="22,50 28,50 25,46" fill={b.color} />
                <ellipse
                  cx="25"
                  cy="24"
                  rx="19"
                  ry="23"
                  fill={b.color}
                />
                <ellipse
                  cx="18"
                  cy="16"
                  rx="4.2"
                  ry="8"
                  fill="rgba(255,255,255,0.38)"
                  transform="rotate(-22 18 16)"
                />
              </svg>
            </button>
          ))}
        </div>

        <div className="shrink-0 w-full rounded-2xl bg-white/[0.08] backdrop-blur-md border glass-glow-card px-3.5 py-2.5 sm:px-4 sm:py-3.5">
          <p className="font-bn text-xs sm:text-base text-amber-100 leading-relaxed">
            {compliment}
          </p>
        </div>

        {poppedCount >= TARGET_POPS && (
          <button
            type="button"
            onClick={onNext}
            className="shrink-0 min-h-[44px] sm:min-h-[46px] px-7 py-2 sm:py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-amber-400 text-white font-semibold text-sm sm:text-base btn-glow-primary hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            Continue to Star Sky
          </button>
        )}
      </div>
    </section>
  );
};
