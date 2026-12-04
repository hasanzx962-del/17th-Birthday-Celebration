import React, { useMemo } from 'react';
import type { MeowMood } from '../types/birthday';

interface AmbientBackdropProps {
  mood: MeowMood;
  levelId: number;
}

interface Particle {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  kind: 'sparkle' | 'star' | 'heart' | 'dot';
}

const MOOD_THEMES: Record<
  MeowMood,
  {
    bgGradient: string;
    orb1: string;
    orb2: string;
    orb3: string;
    particleColor: string;
    heartColor: string;
    density: number;
    speedScale: number;
  }
> = {
  happy: {
    bgGradient: 'from-[#1a0d26] via-[#251132] to-[#140c24]',
    orb1: 'bg-pink-500/24',
    orb2: 'bg-rose-400/20',
    orb3: 'bg-amber-300/14',
    particleColor: 'text-pink-200',
    heartColor: 'text-rose-300',
    density: 28,
    speedScale: 1,
  },
  excited: {
    bgGradient: 'from-[#1f0c29] via-[#2e1036] to-[#170b28]',
    orb1: 'bg-fuchsia-500/28',
    orb2: 'bg-amber-400/22',
    orb3: 'bg-pink-400/24',
    particleColor: 'text-amber-200',
    heartColor: 'text-pink-300',
    density: 38,
    speedScale: 0.78,
  },
  curious: {
    bgGradient: 'from-[#0d112b] via-[#17163b] to-[#110c26]',
    orb1: 'bg-indigo-500/26',
    orb2: 'bg-cyan-400/18',
    orb3: 'bg-violet-400/22',
    particleColor: 'text-cyan-200',
    heartColor: 'text-violet-300',
    density: 24,
    speedScale: 1.1,
  },
  proud: {
    bgGradient: 'from-[#1e0f24] via-[#29132e] to-[#180d1f]',
    orb1: 'bg-amber-400/22',
    orb2: 'bg-rose-500/24',
    orb3: 'bg-purple-400/20',
    particleColor: 'text-amber-100',
    heartColor: 'text-amber-200',
    density: 34,
    speedScale: 0.92,
  },
  cozy: {
    bgGradient: 'from-[#170e24] via-[#24132a] to-[#140b1d]',
    orb1: 'bg-rose-400/18',
    orb2: 'bg-purple-400/18',
    orb3: 'bg-orange-300/14',
    particleColor: 'text-rose-100',
    heartColor: 'text-pink-200',
    density: 18,
    speedScale: 1.35,
  },
};

export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ mood, levelId }) => {
  const theme = MOOD_THEMES[mood];

  const particles = useMemo<Particle[]>(() => {
    const kinds: Particle['kind'][] = ['sparkle', 'star', 'heart', 'dot'];
    return Array.from({ length: theme.density }, (_, i) => {
      // Deterministic pseudo-random spread so mood density changes smoothly without jitter
      const seed1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const seed2 = Math.sin(i * 93.9898 + 19.133) * 23421.6312;
      const r1 = seed1 - Math.floor(seed1);
      const r2 = seed2 - Math.floor(seed2);
      return {
        id: i,
        left: 3 + r1 * 94,
        top: 5 + r2 * 88,
        size: 8 + (i % 4) * 3.5,
        delay: (i * 0.45) % 5,
        duration: (3.2 + (i % 5) * 0.9) * theme.speedScale,
        kind: kinds[i % kinds.length],
      };
    });
  }, [theme.density, theme.speedScale]);

  const bokehLights = useMemo(
    () => [
      { id: 1, left: '12%', top: '18%', size: 'clamp(4.5rem,12vw,9rem)', color: 'rgba(244,114,182,0.14)', delay: '0s' },
      { id: 2, left: '76%', top: '24%', size: 'clamp(5rem,14vw,10rem)', color: 'rgba(255,224,138,0.12)', delay: '-2.5s' },
      { id: 3, left: '28%', top: '68%', size: 'clamp(4rem,10vw,8rem)', color: 'rgba(192,132,252,0.14)', delay: '-5s' },
      { id: 4, left: '82%', top: '72%', size: 'clamp(4.5rem,11vw,8.5rem)', color: 'rgba(244,114,182,0.12)', delay: '-7.2s' },
      { id: 5, left: '52%', top: '42%', size: 'clamp(5.5rem,15vw,11rem)', color: 'rgba(245,185,66,0.09)', delay: '-3.8s' },
    ],
    []
  );

  const isNightSky = levelId === 6;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-gradient-to-br transition-all duration-1000 ${
        isNightSky ? 'from-[#070b1e] via-[#0e1538] to-[#130b29]' : theme.bgGradient
      }`}
    >
      {/* Aurora soft glowing mesh blobs reacting to Meow's mood (smooth radial gradients avoid banding) */}
      <div
        className={`absolute -top-32 -left-24 w-[24rem] h-[24rem] sm:w-[38rem] sm:h-[38rem] rounded-full blur-3xl sm:blur-[110px] transition-colors duration-1000 animate-aurora ${theme.orb1}`}
      />
      <div
        className={`absolute top-1/3 -right-28 w-[22rem] h-[22rem] sm:w-[36rem] sm:h-[36rem] rounded-full blur-3xl sm:blur-[120px] transition-colors duration-1000 animate-aurora ${theme.orb2}`}
        style={{ animationDelay: '-4s' }}
      />
      <div
        className={`absolute -bottom-32 left-1/4 w-[24rem] h-[24rem] sm:w-[34rem] sm:h-[34rem] rounded-full blur-3xl sm:blur-[120px] transition-colors duration-1000 animate-aurora ${theme.orb3}`}
        style={{ animationDelay: '-8s' }}
      />

      {/* Soft Glowing Bokeh Light Orbs */}
      {bokehLights.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full animate-float-slow"
          style={{
            left: b.left,
            top: b.top,
            width: b.size,
            height: b.size,
            animationDelay: b.delay,
            background: `radial-gradient(circle, ${b.color} 0%, rgba(255,255,255,0) 72%)`,
          }}
        />
      ))}

      {/* Subtle starlight radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, rgba(255,245,220,0.035) 0%, rgba(10,5,18,0.46) 100%)',
        }}
      />

      {/* Mood-driven twinkling stars, sparkles & faint glowing floating hearts */}
      {particles.map((p) => (
        <div
          key={`${mood}-${p.id}`}
          className={`absolute ${p.kind === 'heart' ? 'animate-float-slow' : 'animate-sparkle'} transition-colors duration-700 ${
            p.kind === 'heart' ? theme.heartColor : theme.particleColor
          }`}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            opacity: p.kind === 'heart' ? 0.36 : 0.52,
            filter:
              p.kind === 'heart'
                ? 'drop-shadow(0 0 6px rgba(244,114,182,0.55))'
                : 'drop-shadow(0 0 5px rgba(255,224,138,0.5))',
          }}
        >
          {p.kind === 'star' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.4 7.2H22l-6 4.4 2.3 7.2L12 16.4 5.7 20.8 8 13.6 2 9.2h7.6L12 2z" />
            </svg>
          )}
          {p.kind === 'sparkle' && (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1l2.2 8.8L23 12l-8.8 2.2L12 23l-2.2-8.8L1 12l8.8-2.2L12 1z" />
            </svg>
          )}
          {p.kind === 'heart' && (
            <svg width={p.size * 0.95} height={p.size * 0.95} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {p.kind === 'dot' && (
            <span
              className="block rounded-full bg-current shadow-[0_0_8px_currentColor]"
              style={{ width: p.size * 0.35, height: p.size * 0.35 }}
            />
          )}
        </div>
      ))}
    </div>
  );
};
