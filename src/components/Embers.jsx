import { useEffect, useRef } from 'react';
import { reducedMotion } from '../lib/motion.js';

const COLORS = ['255,192,30', '255,140,40', '244,90,30', '214,45,20'];

// Choto komola-rong er fulki (ember) dhire dhire upore uthe. Shudhu canvas, kono video lage na.
// Screen e na thakle ba tab hidden thakle animation ghure na, phone e kom fulki.
export default function Embers() {
  const ref = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const canvas = ref.current;
    const box = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const count = window.innerWidth < 700 ? 20 : 44;
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = 0;

    const spark = () => ({ x: 0, y: 0, r: 1, vy: 20, sway: 10, phase: 0, speed: 1, c: COLORS[0] });
    const sparks = Array.from({ length: count }, spark);

    const reset = (p, anywhere) => {
      p.x = Math.random() * w;
      p.y = anywhere ? Math.random() * h : h + 8;
      p.r = 0.8 + Math.random() * 2.1;
      p.vy = 16 + Math.random() * 38;
      p.sway = 6 + Math.random() * 18;
      p.phase = Math.random() * Math.PI * 2;
      p.speed = 0.6 + Math.random() * 1.4;
      p.c = COLORS[Math.floor(Math.random() * COLORS.length)];
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = box.clientWidth;
      h = box.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sparks.forEach((p) => reset(p, true));
    };

    const draw = (now) => {
      const dt = Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const p of sparks) {
        p.y -= p.vy * dt;
        p.phase += p.speed * dt;
        if (p.y < -10) reset(p, false);
        const x = p.x + Math.sin(p.phase) * p.sway;
        const life = Math.max(0, Math.min(1, 1 - p.y / h));
        const glow = Math.sin(life * Math.PI) * (0.55 + 0.45 * Math.sin(p.phase * 3));
        if (glow <= 0.02) continue;
        ctx.fillStyle = `rgba(${p.c},${(glow * 0.22).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, p.y, p.r * 3, 0, 6.2832);
        ctx.fill();
        ctx.fillStyle = `rgba(${p.c},${Math.min(1, glow).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, p.y, p.r, 0, 6.2832);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    const start = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); } };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };

    resize();
    const sizer = new ResizeObserver(resize);
    sizer.observe(box);
    const watcher = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    watcher.observe(box);

    return () => { stop(); sizer.disconnect(); watcher.disconnect(); };
  }, []);

  return <canvas ref={ref} className="embers" aria-hidden="true" />;
}
