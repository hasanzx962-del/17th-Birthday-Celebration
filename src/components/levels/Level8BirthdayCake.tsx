import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PERSON, SONG_LYRICS } from '../../data/birthdayContent';
import { FireworksCanvas } from '../FireworksCanvas';

interface Level8BirthdayCakeProps {
  onCandleLit: (litCount: number, total: number) => void;
  onAllCandlesLit: () => void;
  onCandlesBlown: () => void;
  onNext: () => void;
}

const TOTAL_CANDLES = 17;

type CandleState = 'unlit' | 'lit' | 'blowing' | 'out';

interface CandleSlot {
  id: number;
  x: number; // SVG x in 420x320 viewBox
  y: number; // Base y where candle sits on tier
  stripeColor: string;
  bodyColor: string;
}

const CANDLE_PALETTES = [
  { body: '#FBCFE8', stripe: '#F472B6' },
  { body: '#E9D5FF', stripe: '#A855F7' },
  { body: '#FEF3C7', stripe: '#F59E0B' },
  { body: '#FCE7F3', stripe: '#EC4899' },
];

// 17 evenly spaced candles: 8 on top tier, 9 on bottom tier
const CANDLE_SLOTS: CandleSlot[] = [
  // Top tier (8 evenly spaced candles)
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({
    id: i,
    x: 134 + i * 21.71,
    y: 92,
    bodyColor: CANDLE_PALETTES[i % 4].body,
    stripeColor: CANDLE_PALETTES[i % 4].stripe,
  })),
  // Bottom tier (9 evenly spaced candles across full front ledge)
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({
    id: 8 + i,
    x: 48 + i * 40.5,
    y: 178,
    bodyColor: CANDLE_PALETTES[(8 + i) % 4].body,
    stripeColor: CANDLE_PALETTES[(8 + i) % 4].stripe,
  })),
];

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  isConfetti: boolean;
  rot: number;
  vRot: number;
}

export const Level8BirthdayCake: React.FC<Level8BirthdayCakeProps> = ({
  onCandleLit,
  onAllCandlesLit,
  onCandlesBlown,
  onNext,
}) => {
  const [candles, setCandles] = useState<CandleState[]>(() =>
    Array.from({ length: TOTAL_CANDLES }, () => 'unlit')
  );
  const [allLitTriggered, setAllLitTriggered] = useState(false);
  const [activeLyricIdx, setActiveLyricIdx] = useState<number | null>(null);
  const [blowTapped, setBlowTapped] = useState(false);
  const [fireworksActive, setFireworksActive] = useState(false);
  const [showBirthdayText, setShowBirthdayText] = useState(false);
  const [showNextBtn, setShowNextBtn] = useState(false);
  const [celebratePulse, setCelebratePulse] = useState(false);

  const timersRef = useRef<number[]>([]);
  const burstCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstParticlesRef = useRef<BurstParticle[]>([]);
  const burstRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      if (burstRafRef.current) cancelAnimationFrame(burstRafRef.current);
    };
  }, []);

  useEffect(() => {
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
    };
  }, []);

  const runBurstLoop = useCallback(() => {
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    const next: BurstParticle[] = [];
    for (const p of burstParticlesRef.current) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.isConfetti ? 0.08 : 0.05;
      p.vx *= 0.985;
      p.rot += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha > 0.02) {
        next.push(p);
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.isConfetti ? 6 : 12;
        ctx.translate(p.x, p.y);
        if (p.isConfetti) {
          ctx.rotate(p.rot);
          ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    ctx.restore();
    burstParticlesRef.current = next;

    if (next.length > 0) {
      burstRafRef.current = requestAnimationFrame(runBurstLoop);
    } else {
      ctx.clearRect(0, 0, w, h);
      burstRafRef.current = null;
    }
  }, []);

  const spawnLitCelebrationBurst = useCallback(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    const colors = ['#FFE08A', '#F472B6', '#C084FC', '#38BDF8', '#FB7185'];

    for (let i = 0; i < 64; i++) {
      const angle = (Math.PI * 2 * i) / 64 + (Math.random() - 0.5) * 0.25;
      const speed = 2.4 + Math.random() * 5.2;
      const isConfetti = i % 2 === 0;
      burstParticlesRef.current.push({
        x: w * 0.5 + (Math.random() - 0.5) * 90,
        y: h * 0.44 + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.6,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.008,
        size: isConfetti ? 3.5 + Math.random() * 2.5 : 2.2 + Math.random() * 2.4,
        color: colors[i % colors.length],
        isConfetti,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
      });
    }

    if (!burstRafRef.current) {
      burstRafRef.current = requestAnimationFrame(runBurstLoop);
    }
  }, [runBurstLoop]);

  const litCount = candles.filter((c) => c === 'lit').length;
  const litRatio = litCount / TOTAL_CANDLES;

  const triggerAllLitCelebration = () => {
    setAllLitTriggered(true);
    setCelebratePulse(true);
    spawnLitCelebrationBurst();
    onAllCandlesLit();

    SONG_LYRICS.forEach((line, lIdx) => {
      const startId = window.setTimeout(() => {
        setActiveLyricIdx(lIdx);
      }, line.startSec * 1000);
      timersRef.current.push(startId);
    });

    const endId = window.setTimeout(() => {
      setActiveLyricIdx(null);
    }, 13500);
    timersRef.current.push(endId);
  };

  const handleCandleTap = (idx: number) => {
    if (allLitTriggered) return;
    if (candles[idx] !== 'unlit') return;

    const updated = candles.map((c, i) => (i === idx ? 'lit' : c));
    setCandles(updated);
    const newLitCount = updated.filter((c) => c === 'lit').length;
    onCandleLit(newLitCount, TOTAL_CANDLES);

    if (newLitCount === TOTAL_CANDLES) {
      triggerAllLitCelebration();
    }
  };

  const handleLightRemaining = () => {
    if (allLitTriggered) return;
    const updated: CandleState[] = candles.map(() => 'lit');
    setCandles(updated);
    onCandleLit(TOTAL_CANDLES, TOTAL_CANDLES);
    triggerAllLitCelebration();
  };

  const handleBlowCandles = () => {
    if (blowTapped) return;
    setBlowTapped(true);
    setCelebratePulse(false);
    onCandlesBlown();

    for (let i = 0; i < TOTAL_CANDLES; i++) {
      const blowId = window.setTimeout(() => {
        setCandles((prev) => prev.map((c, idx) => (idx === i ? 'blowing' : c)));
      }, i * 65);

      const outId = window.setTimeout(() => {
        setCandles((prev) => prev.map((c, idx) => (idx === i ? 'out' : c)));
      }, i * 65 + 450);

      timersRef.current.push(blowId, outId);
    }

    const fwStartId = window.setTimeout(() => {
      setFireworksActive(true);
      setShowBirthdayText(true);
    }, 350);

    const nextRevealId = window.setTimeout(() => {
      setShowNextBtn(true);
    }, 9000);

    timersRef.current.push(fwStartId, nextRevealId);
  };

  return (
    <section className="relative flex flex-col items-center justify-between h-full min-h-0 w-full px-3 sm:px-6 py-1.5 overflow-hidden text-center">
      {/* Behind-Cake Fireworks Canvas */}
      <FireworksCanvas
        active={fireworksActive}
        mode="behind"
        durationMs={9000}
        includeCakeCelebration={true}
      />

      {/* Confetti & Sparkle Burst Canvas when all 17 candles are lit */}
      <canvas
        ref={burstCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-20"
      />

      {/* TOP LYRICS / COUNTER HEADER */}
      <div className="relative z-10 w-full max-w-xl shrink-0 min-h-[48px] sm:min-h-[58px] flex flex-col items-center justify-center">
        {activeLyricIdx !== null ? (
          <p
            key={activeLyricIdx}
            className="font-display title-glow italic text-[clamp(1.1rem,1rem+0.9vw,1.9rem)] font-semibold text-amber-100 transition-opacity duration-500 animate-pulse"
          >
            {SONG_LYRICS[activeLyricIdx].text}
          </p>
        ) : showBirthdayText ? (
          <p className="font-display title-glow text-[clamp(1.35rem,1.1rem+1.1vw,2.2rem)] font-semibold bg-gradient-to-r from-pink-200 via-amber-200 to-fuchsia-200 bg-clip-text text-transparent">
            Happy Birthday {PERSON.shortName}
          </p>
        ) : (
          <div>
            <p className="text-[11px] sm:text-sm text-pink-200/85 tabular-nums">
              Lit: {litCount} / {TOTAL_CANDLES}
            </p>
            <h2 className="font-display title-glow text-[clamp(1.2rem,1rem+0.9vw,1.9rem)] font-semibold text-pink-50 leading-tight">
              Light All 17 Candles
            </h2>
          </div>
        )}
      </div>

      {/* CENTER 4K 2D ILLUSTRATED TWO-TIER CAKE */}
      <div className="relative z-10 flex-1 min-h-0 w-full max-w-[min(94vw,38rem)] flex items-center justify-center my-0.5">
        {/* Dynamic Warm Candlelight Ambient Halo scaling with lit candles */}
        {litCount > 0 && (
          <div
            aria-hidden="true"
            style={{ opacity: celebratePulse ? 0.85 : 0.22 + litRatio * 0.45 }}
            className={`pointer-events-none absolute w-[clamp(14rem,65vw,26rem)] h-[clamp(11rem,45vw,20rem)] rounded-full bg-amber-300/35 blur-3xl transition-opacity duration-500 ${
              celebratePulse ? 'animate-glow-pulse-slow' : ''
            }`}
          />
        )}

        {/* Slowly rising tiny vector sparkles & hearts around the cake */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <svg viewBox="0 0 24 24" className="absolute left-[14%] bottom-[26%] w-4 h-4 text-amber-200 animate-rise-fade drop-shadow-[0_0_8px_rgba(255,224,138,0.85)]" fill="currentColor">
            <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="absolute right-[14%] bottom-[30%] w-4 h-4 text-pink-300 animate-rise-fade drop-shadow-[0_0_8px_rgba(244,114,182,0.85)]"
            style={{ animationDelay: '0.9s' }}
            fill="currentColor"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="absolute left-[22%] top-[22%] w-3.5 h-3.5 text-amber-100 animate-rise-fade drop-shadow-[0_0_8px_rgba(255,224,138,0.85)]"
            style={{ animationDelay: '1.6s' }}
            fill="currentColor"
          >
            <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" />
          </svg>
        </div>

        {/* 2D Vector Cake SVG + Overlaid Hitboxes for 17 Candles */}
        <div className="relative w-[clamp(19.5rem,min(88vw,46dvh*1.32),35rem)] aspect-[420/312] animate-cake-breathe">
          <svg
            viewBox="0 0 420 312"
            fill="none"
            className="w-full h-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]"
          >
            <defs>
              <filter id="cakeGoldGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="b1" />
                <feFlood floodColor="#FFE08A" floodOpacity="0.85" result="c1" />
                <feComposite in="c1" in2="b1" operator="in" result="g1" />
                <feMerge>
                  <feMergeNode in="g1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="flameWarmGlow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="fb1" />
                <feMerge>
                  <feMergeNode in="fb1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="cakeGoldBadge" x1="185" y1="6" x2="235" y2="46" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF5C8" />
                <stop offset="50%" stopColor="#FFE08A" />
                <stop offset="100%" stopColor="#E0A52E" />
              </linearGradient>
              <linearGradient id="topTierGrad" x1="120" y1="92" x2="300" y2="168" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFD6E7" />
                <stop offset="55%" stopColor="#F9A8D4" />
                <stop offset="100%" stopColor="#F472B6" />
              </linearGradient>
              <linearGradient id="bottomTierGrad" x1="30" y1="168" x2="390" y2="258" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FBCFE8" />
                <stop offset="50%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#DB2777" />
              </linearGradient>
              <linearGradient id="creamDripGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFDF9" />
                <stop offset="100%" stopColor="#FCE7F3" />
              </linearGradient>
              <linearGradient id="cakePlateGrad" x1="20" y1="256" x2="400" y2="274" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E0A52E" />
                <stop offset="50%" stopColor="#FFF5C8" />
                <stop offset="100%" stopColor="#E0A52E" />
              </linearGradient>
              <radialGradient id="frostingLightGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE08A" stopOpacity="0.72" />
                <stop offset="55%" stopColor="#FBBF24" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="flameOuter" cx="50%" cy="60%" r="55%">
                <stop offset="0%" stopColor="#FFFDF5" />
                <stop offset="45%" stopColor="#FDE047" />
                <stop offset="100%" stopColor="#F97316" />
              </radialGradient>
            </defs>

            {/* Soft flat ground shadow */}
            <ellipse cx="210" cy="292" rx="166" ry="12" fill="#090312" opacity="0.5" />

            {/* Pretty Cake Stand / Plate with Gold Rim */}
            <path d="M172 268 H248 L260 288 H160 Z" fill="#3B1A5C" stroke="#E0A52E" strokeWidth="2.2" />
            <ellipse cx="210" cy="288" rx="60" ry="6" fill="url(#cakePlateGrad)" />
            <rect x="20" y="256" width="380" height="14" rx="7" fill="#FFF7FB" stroke="url(#cakePlateGrad)" strokeWidth="3" />

            {/* BOTTOM TIER (Flat 2D vector, wider 360px for 9 evenly spaced candles) */}
            <rect
              x="30"
              y="168"
              width="360"
              height="90"
              rx="18"
              fill="url(#bottomTierGrad)"
              stroke="#6B1D5C"
              strokeWidth="2.2"
            />
            <rect x="40" y="176" width="14" height="72" rx="7" fill="#FFFFFF" opacity="0.2" />

            {/* Wavy Cream Drip on Bottom Tier */}
            <path
              d="M30 180 Q30 168 44 168 H376 Q390 168 390 180 V189 C376 199 364 184 350 192 C336 200 324 184 310 192 C296 200 284 184 270 192 C256 200 244 184 230 192 C216 200 204 184 190 192 C176 200 164 184 150 192 C136 200 124 184 110 192 C96 200 84 184 70 192 C56 200 42 192 30 189 Z"
              fill="url(#creamDripGrad)"
              stroke="#9D174D"
              strokeWidth="1.4"
            />

            {/* Bottom Tier Piped Pearls along base */}
            {Array.from({ length: 22 }).map((_, i) => (
              <circle
                key={`bpearl-${i}`}
                cx={42 + i * 16}
                cy={255}
                r={5.2}
                fill="#FFFDF9"
                stroke="#F5B942"
                strokeWidth="1.1"
              />
            ))}

            {/* Small Gold Sprinkles & Strawberries on Bottom Tier */}
            <rect x="64" y="212" width="7" height="2.4" rx="1.2" fill="#FFE08A" transform="rotate(-18 64 212)" />
            <rect x="348" y="212" width="7" height="2.4" rx="1.2" fill="#FFE08A" transform="rotate(20 348 212)" />
            <rect x="82" y="236" width="6" height="2.2" rx="1.1" fill="#FDE047" transform="rotate(14 82 236)" />
            <rect x="330" y="236" width="6" height="2.2" rx="1.1" fill="#FDE047" transform="rotate(-14 330 236)" />
            <path d="M56 226 C56 221, 66 221, 66 226 C66 231, 61 235, 61 235 C61 235, 56 231, 56 226 Z" fill="#FB7185" stroke="#881337" strokeWidth="1" />
            <path d="M354 226 C354 221, 364 221, 364 226 C364 231, 359 235, 359 235 C359 235, 354 231, 354 226 Z" fill="#FB7185" stroke="#881337" strokeWidth="1" />

            {/* Bottom Tier Centered Text */}
            <text
              x="210"
              y="228"
              textAnchor="middle"
              fill="#4A1942"
              className="font-display italic font-semibold"
              fontSize="17"
            >
              Happy Birthday, Ayesha!
            </text>

            {/* TOP TIER (Flat 2D vector, holds 8 evenly spaced candles) */}
            <rect
              x="120"
              y="92"
              width="180"
              height="76"
              rx="16"
              fill="url(#topTierGrad)"
              stroke="#6B1D5C"
              strokeWidth="2.2"
            />
            <rect x="130" y="100" width="11" height="58" rx="5.5" fill="#FFFFFF" opacity="0.22" />

            {/* Wavy Cream Drip on Top Tier */}
            <path
              d="M120 102 Q120 92 134 92 H286 Q300 92 300 102 V110 C289 118 279 105 268 113 C257 121 247 105 236 113 C225 121 215 105 204 113 C193 121 183 105 172 113 C161 121 151 105 140 113 C130 119 124 113 120 110 Z"
              fill="url(#creamDripGrad)"
              stroke="#9D174D"
              strokeWidth="1.4"
            />

            {/* Tiny Flowers on Top Tier (flanking Sweet 17 · Meow) */}
            <circle cx="140" cy="124" r="3.2" fill="#FFFDF9" />
            <circle cx="140" cy="124" r="1.3" fill="#F5B942" />
            <circle cx="280" cy="124" r="3.2" fill="#FFFDF9" />
            <circle cx="280" cy="124" r="1.3" fill="#F5B942" />

            {/* Top Tier Centered Text (cleanly above bottom candle flames) */}
            <text
              x="210"
              y="128"
              textAnchor="middle"
              fill="#4A1942"
              className="font-display italic font-semibold"
              fontSize="14"
            >
              Sweet 17 · Meow
            </text>

            {/* Glossy Gold "17" Badge Above Cake with Pulsing Glow */}
            <g filter="url(#cakeGoldGlow)">
              <circle cx="210" cy="24" r="18" fill="url(#cakeGoldBadge)" stroke="#FFFDF5" strokeWidth="2" />
              <path d="M198 16 Q207 9 217 13" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
              <text
                x="210"
                y="30.5"
                textAnchor="middle"
                fill="#4A1942"
                className="font-display font-bold"
                fontSize="17"
              >
                17
              </text>
            </g>

            {/* 17 EVENLY SPACED VECTOR CANDLES (8 TOP + 9 BOTTOM) + DYNAMIC GLOW */}
            {CANDLE_SLOTS.map((slot) => {
              const st = candles[slot.id];
              const topY = slot.y - 22;
              const haloOpacity = 0.24 + litRatio * 0.28;
              const haloRadius = 10 + litRatio * 4.5;
              const castOpacity = 0.45 + litRatio * 0.45;
              return (
                <g key={slot.id}>
                  {/* Warm light cast on frosting nearby when lit (brightens as more candles light) */}
                  {st === 'lit' && (
                    <circle
                      cx={slot.x}
                      cy={slot.y + 3}
                      r={14 + litRatio * 5}
                      opacity={castOpacity}
                      fill="url(#frostingLightGlow)"
                    />
                  )}

                  {/* Striped Candle Body */}
                  <rect
                    x={slot.x - 3.75}
                    y={topY}
                    width="7.5"
                    height="22"
                    rx="2.3"
                    fill={slot.bodyColor}
                    stroke="#6B1D5C"
                    strokeWidth="1"
                  />
                  {/* Diagonal Pastel Stripes */}
                  <line x1={slot.x - 2.8} y1={topY + 6} x2={slot.x + 2.8} y2={topY + 3} stroke={slot.stripeColor} strokeWidth="2" />
                  <line x1={slot.x - 2.8} y1={topY + 13} x2={slot.x + 2.8} y2={topY + 10} stroke={slot.stripeColor} strokeWidth="2" />
                  <line x1={slot.x - 2.8} y1={topY + 19} x2={slot.x + 2.8} y2={topY + 16} stroke={slot.stripeColor} strokeWidth="2" />
                  {/* Highlight line */}
                  <line x1={slot.x - 1.8} y1={topY + 2} x2={slot.x - 1.8} y2={topY + 20} stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />

                  {/* Visible Wick */}
                  <line x1={slot.x} y1={topY} x2={slot.x} y2={topY - 4.5} stroke="#4A1942" strokeWidth="1.4" strokeLinecap="round" />

                  {/* Animated Teardrop Flame with Layered Warm Glow & Dynamic Halo */}
                  {st === 'lit' && (
                    <g
                      style={{ transformOrigin: `${slot.x}px ${topY - 4.5}px` }}
                      className="animate-flame"
                      filter="url(#flameWarmGlow)"
                    >
                      <circle cx={slot.x} cy={topY - 11} r={haloRadius} fill="#FDBA74" opacity={haloOpacity} />
                      <circle cx={slot.x} cy={topY - 11} r={6.5 + litRatio * 2} fill="#FDE047" opacity={haloOpacity + 0.15} />
                      <path
                        d={`M${slot.x} ${topY - 19} C${slot.x + 5} ${topY - 13}, ${slot.x + 4.5} ${topY - 5.5}, ${slot.x} ${topY - 4.5} C${slot.x - 4.5} ${topY - 5.5}, ${slot.x - 5} ${topY - 13}, ${slot.x} ${topY - 19} Z`}
                        fill="url(#flameOuter)"
                      />
                      <ellipse cx={slot.x} cy={topY - 9} rx="1.6" ry="3" fill="#FFFFFF" opacity="0.95" />
                    </g>
                  )}

                  {/* Blowing Wind Flame + Rising Smoke */}
                  {st === 'blowing' && (
                    <g style={{ transformOrigin: `${slot.x}px ${topY - 4.5}px` }} className="animate-flame-blow">
                      <path
                        d={`M${slot.x} ${topY - 18} C${slot.x + 4.5} ${topY - 13}, ${slot.x + 4} ${topY - 5.5}, ${slot.x} ${topY - 4.5} C${slot.x - 4} ${topY - 5.5}, ${slot.x - 4.5} ${topY - 13}, ${slot.x} ${topY - 18} Z`}
                        fill="url(#flameOuter)"
                      />
                    </g>
                  )}
                  {(st === 'blowing' || st === 'out') && (
                    <circle
                      cx={slot.x}
                      cy={topY - 9}
                      r="3"
                      fill="#E2E8F0"
                      opacity="0.65"
                      className="animate-smoke"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Accessible Interactive Hitboxes aligned directly over the 17 SVG candles */}
          {CANDLE_SLOTS.map((slot) => (
            <button
              key={`btn-${slot.id}`}
              type="button"
              onClick={() => handleCandleTap(slot.id)}
              disabled={candles[slot.id] !== 'unlit' || allLitTriggered}
              aria-label={`Light candle ${slot.id + 1}`}
              className="absolute -translate-x-1/2 -translate-y-full min-w-[20px] min-h-[44px] w-[5.2%] h-[16%] bg-transparent cursor-pointer disabled:cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-md"
              style={{
                left: `${(slot.x / 420) * 100}%`,
                top: `${(slot.y / 312) * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      {/* BOTTOM ACTION ZONE */}
      <div className="relative z-10 shrink-0 min-h-[52px] flex flex-wrap items-center justify-center gap-2.5 pb-1">
        {!allLitTriggered && (
          <>
            <span className="font-bn text-xs sm:text-sm text-pink-100/85">
              মোমবাতিতে ট্যাপ করো অথবা
            </span>
            <button
              type="button"
              onClick={handleLightRemaining}
              className="btn-glow-soft min-h-[44px] px-5 py-2 rounded-2xl bg-white/12 hover:bg-white/20 text-xs sm:text-sm font-medium text-amber-100 transition-all active:scale-95 cursor-pointer whitespace-nowrap"
            >
              Light remaining
            </button>
          </>
        )}

        {allLitTriggered && !blowTapped && (
          <button
            type="button"
            onClick={handleBlowCandles}
            className="btn-glow-primary min-h-[46px] px-7 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-pink-500 to-rose-500 text-white font-bn font-semibold text-sm sm:text-base hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            মোমবাতি নিভিয়ে দাও
          </button>
        )}

        {blowTapped && !showNextBtn && (
          <p className="font-bn text-xs sm:text-sm text-amber-100/90 animate-pulse">
            চোখ বন্ধ করে একটা সুন্দর ইচ্ছা করো, আয়েশা!
          </p>
        )}

        {showNextBtn && (
          <button
            type="button"
            onClick={onNext}
            className="btn-glow-primary min-h-[46px] px-7 py-2.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold text-sm sm:text-base hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            Continue to Secret Letter
          </button>
        )}
      </div>
    </section>
  );
};
