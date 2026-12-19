import { useEffect, useRef } from 'react';

const SPARK_COLORS = ['#ffc800', '#ffffff', '#58cc02', '#1cb0f6', '#ff86d0'];
const MAX_PARTICLES = 160;

// Canvas unique. La boucle ne tourne que lorsqu'il reste des particules : pas de coût au repos.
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
        p.vy += 0.35 * dt;
        p.vx *= 0.985;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) {
          s.parts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        if (p.shape === 0) {
          // losange (facette de diamant)
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.7, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.7, 0);
        } else {
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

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
        const speed = 3 + Math.random() * 7;
        s.parts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 4,
          rot: Math.random() * 6,
          vr: (Math.random() - 0.5) * 0.3,
          size: 5 + Math.random() * 7,
          life: 1,
          decay: 0.012 + Math.random() * 0.01,
          color: colors[Math.floor(Math.random() * colors.length)],
          shape: Math.random() < 0.7 ? 0 : 1,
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
