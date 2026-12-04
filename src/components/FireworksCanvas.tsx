import React, { useEffect, useRef } from 'react';

export interface FireworksCanvasProps {
  active: boolean;
  triggerKey?: number;
  mode: 'behind' | 'overlay';
  durationMs?: number;
  includeCakeCelebration?: boolean;
  onLaunchSound?: () => void;
  onBurstSound?: () => void;
  onShowComplete?: () => void;
}

type BurstShape = 'round' | 'heart' | 'star';

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  shape: BurstShape;
  trail: Array<{ x: number; y: number }>;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  gravity: number;
  glitter: boolean;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rot: number;
  vRot: number;
  alpha: number;
}

interface FloatingBalloon {
  x: number;
  y: number;
  vy: number;
  swayPhase: number;
  radius: number;
  color: string;
  alpha: number;
}

const PALETTE = ['#f472b6', '#fbbf24', '#c084fc', '#60a5fa', '#ffffff', '#fda4af'];
const SHAPES: BurstShape[] = ['round', 'heart', 'star'];

export const FireworksCanvas: React.FC<FireworksCanvasProps> = ({
  active,
  triggerKey = 0,
  mode,
  durationMs = 8500,
  includeCakeCelebration = false,
  onLaunchSound,
  onBurstSound,
  onShowComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onLaunchRef = useRef(onLaunchSound);
  const onBurstRef = useRef(onBurstSound);
  const onCompleteRef = useRef(onShowComplete);

  onLaunchRef.current = onLaunchSound;
  onBurstRef.current = onBurstSound;
  onCompleteRef.current = onShowComplete;

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('orientationchange', resize);

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const confetti: ConfettiPiece[] = [];
    const balloons: FloatingBalloon[] = [];

    const showStart = performance.now();
    let lastSpawn = 0;
    let nextInterval = 220;
    let completed = false;

    const spawnRocket = () => {
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      const startX = width * (0.12 + Math.random() * 0.76);
      const targetY = height * (0.14 + Math.random() * 0.34);
      const speed = 7.5 + Math.random() * 3.5;

      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.8,
        vy: -speed,
        targetY,
        color,
        shape,
        trail: [],
      });

      if (mode === 'overlay') {
        onLaunchRef.current?.();
      }
    };

    const explodeRocket = (r: Rocket) => {
      const isOverlay = mode === 'overlay';
      const count = r.shape === 'round' ? 56 : r.shape === 'heart' ? 62 : 60;
      const secondaryColor = PALETTE[(PALETTE.indexOf(r.color) + 2) % PALETTE.length];

      for (let i = 0; i < count; i++) {
        let vx = 0;
        let vy = 0;
        const speedScale = (width < 540 ? 2.6 : width > 2000 ? 4.4 : 3.5) + Math.random() * 1.2;

        if (r.shape === 'round') {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
          const mag = speedScale * (0.55 + Math.random() * 0.55);
          vx = Math.cos(angle) * mag;
          vy = Math.sin(angle) * mag;
        } else if (r.shape === 'heart') {
          const t = (Math.PI * 2 * i) / count;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          const norm = speedScale * 0.19;
          vx = hx * norm + (Math.random() - 0.5) * 0.25;
          vy = hy * norm + (Math.random() - 0.5) * 0.25;
        } else {
          const points = 5;
          const step = (Math.PI * 2) / count;
          const angle = i * step;
          const starMod = 0.5 + 0.5 * Math.abs(Math.cos((points * angle) / 2));
          const mag = speedScale * (0.45 + starMod * 0.85);
          vx = Math.cos(angle - Math.PI / 2) * mag;
          vy = Math.sin(angle - Math.PI / 2) * mag;
        }

        sparks.push({
          x: r.x,
          y: r.y,
          vx,
          vy,
          color: i % 4 === 0 ? secondaryColor : r.color,
          alpha: isOverlay ? 0.82 : 0.95,
          decay: 0.011 + Math.random() * 0.009,
          size: isOverlay ? 2.1 + Math.random() * 1.6 : 2.3 + Math.random() * 1.8,
          gravity: 0.045,
          glitter: i % 3 === 0,
        });
      }

      for (let g = 0; g < 16; g++) {
        sparks.push({
          x: r.x + (Math.random() - 0.5) * 32,
          y: r.y + (Math.random() - 0.5) * 24,
          vx: (Math.random() - 0.5) * 1.6,
          vy: (Math.random() - 0.3) * 1.4,
          color: g % 2 === 0 ? '#ffffff' : '#fbbf24',
          alpha: isOverlay ? 0.72 : 0.9,
          decay: 0.008 + Math.random() * 0.006,
          size: 1.6 + Math.random() * 1.2,
          gravity: 0.065,
          glitter: true,
        });
      }

      if (mode === 'overlay') {
        onBurstRef.current?.();
      }
    };

    if (includeCakeCelebration) {
      for (let i = 0; i < 65; i++) {
        confetti.push({
          x: Math.random() * width,
          y: -Math.random() * height * 0.5,
          vx: (Math.random() - 0.5) * 1.6,
          vy: 1.5 + Math.random() * 2.2,
          w: 6 + Math.random() * 5,
          h: 4 + Math.random() * 4,
          color: PALETTE[i % PALETTE.length],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          alpha: 0.9,
        });
      }
      for (let b = 0; b < 9; b++) {
        balloons.push({
          x: width * (0.08 + (b / 8) * 0.84),
          y: height + 40 + (b % 3) * 80,
          vy: -(0.9 + Math.random() * 0.7),
          swayPhase: Math.random() * Math.PI * 2,
          radius: 16 + (b % 3) * 4,
          color: PALETTE[b % 4],
          alpha: 0.82,
        });
      }
    }

    spawnRocket();
    const t1 = window.setTimeout(() => spawnRocket(), 140);
    const t2 = window.setTimeout(() => spawnRocket(), 280);

    const loop = (now: number) => {
      const elapsed = now - showStart;
      const spawningPhase = elapsed < durationMs - 1800;
      const globalFade =
        elapsed > durationMs - 1400
          ? Math.max(0, 1 - (elapsed - (durationMs - 1400)) / 1400)
          : 1;

      ctx.clearRect(0, 0, width, height);

      if (spawningPhase && now - lastSpawn > nextInterval) {
        lastSpawn = now;
        nextInterval = 260 + Math.random() * 340;
        spawnRocket();
        if (Math.random() > 0.48) {
          spawnRocket();
        }
      }

      for (let i = balloons.length - 1; i >= 0; i--) {
        const b = balloons[i];
        b.y += b.vy;
        b.swayPhase += 0.03;
        const bx = b.x + Math.sin(b.swayPhase) * 14;
        ctx.save();
        ctx.globalAlpha = b.alpha * globalFade;
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bx, b.y + b.radius * 1.15);
        ctx.lineTo(bx + Math.sin(b.swayPhase) * 4, b.y + b.radius * 2.5);
        ctx.stroke();

        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(bx, b.y, b.radius * 0.86, b.radius * 1.08, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255,255,255,0.38)';
        ctx.beginPath();
        ctx.ellipse(bx - b.radius * 0.28, b.y - b.radius * 0.35, b.radius * 0.16, b.radius * 0.32, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.x += c.vx + Math.sin(elapsed * 0.004 + i) * 0.35;
        c.y += c.vy;
        c.rot += c.vRot;
        if (c.y > height + 20 && spawningPhase) {
          c.y = -12;
          c.x = Math.random() * width;
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = c.alpha * globalFade;
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.985;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          ctx.globalAlpha = ((t + 1) / r.trail.length) * (mode === 'overlay' ? 0.55 : 0.85) * globalFade;
          ctx.shadowBlur = 8;
          ctx.shadowColor = r.color;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5 + (t / r.trail.length) * 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        if (r.y <= r.targetY || r.vy > -1.4) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.975;
        s.vy = s.vy * 0.975 + s.gravity;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const twinkle = s.glitter ? 0.65 + 0.35 * Math.sin(now * 0.04 + i) : 1;
        const renderAlpha =
          Math.max(0, s.alpha) *
          twinkle *
          globalFade *
          (mode === 'overlay' ? 0.72 : 0.95);

        ctx.globalAlpha = renderAlpha;
        ctx.shadowBlur = mode === 'overlay' ? 10 : 12;
        ctx.shadowColor = s.color;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (elapsed < durationMs || rockets.length > 0 || sparks.length > 0) {
        rafId = window.requestAnimationFrame(loop);
      } else if (!completed) {
        completed = true;
        ctx.clearRect(0, 0, width, height);
        onCompleteRef.current?.();
      }
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('orientationchange', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active, triggerKey, mode, durationMs, includeCakeCelebration]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none ${
        mode === 'overlay' ? 'z-[9999]' : 'z-0'
      }`}
    />
  );
};
