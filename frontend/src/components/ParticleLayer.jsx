import { useEffect, useRef } from 'react';

const SPARK_COLORS = ['#ffc800', '#ffffff', '#58cc02', '#1cb0f6', '#ff86d0'];
const MAX_PARTICLES = 160;

// Canvas unique, pixels carrés (style jeu vidéo). La boucle ne tourne que pendant une explosion.
export default function ParticleLayer() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const s = { parts: [], raf: 0, last: 0, w: 0, h: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      s.w = window.innerWidth;
      s.h = window.innerHeight;
      canvas.width = s.w * dpr;
      canvas.height = s.h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now) => {
      const dt = Math.min((now - s.last) / 16.67, 2.5);
      s.last = now;
      ctx.clearRect(0, 0, s.w, s.h);

      for (let i = s.parts.length - 1; i >= 0; i--) {
        const p = s.parts[i];
        p.vy += 0.4 * dt;
        p.vx *= 0.98;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) {
          s.parts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x - p.size / 2), Math.round(p.y - p.size / 2), p.size, p.size);
      }
      ctx.globalAlpha = 1;

      if (s.parts.length) {
        s.raf = requestAnimationFrame(frame);
      } else {
        s.raf = 0;
      }
    };

    const onBurst = (e) => {
      if (reduce.matches) return;
      const { x, y, color, count } = e.detail;
      const colors = [color, ...SPARK_COLORS];
      for (let i = 0; i < count && s.parts.length < MAX_PARTICLES; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 6;
        s.parts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4,
          size: Math.random() < 0.5 ? 4 : 8,
          life: 1,
          decay: 0.014 + Math.random() * 0.01,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      if (!s.raf) {
        s.last = performance.now();
        s.raf = requestAnimationFrame(frame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('fx:burst', onBurst);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('fx:burst', onBurst);
      cancelAnimationFrame(s.raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="fx-layer" aria-hidden="true" />;
}
