import { useEffect, useRef } from 'react';

const GAP = 22; // px between dot centres, the same as the .dot-grid pattern in index.css
const FRAME_MS = 1000 / 30; // 30 fps is plenty for a slow twinkle and saves battery
const SHARE = 0.015; // share of the dots lit at any moment

// Background: a static grid of faint dots (pure CSS, see .dot-grid) with a few dots that slowly light up
// in the instrument's accent colour and fade again. Only the lit dots are drawn on the canvas, so each
// frame is cheap. Inspired by Aceternity's "Dotted Glow Background", written from scratch for this app.
// With reduced motion, only the static grid shows.
export default function DottedGlow() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let columns = 0;
    let rows = 0;
    let lit = [];
    let frame = 0;
    let last = 0;
    let accent = '#22d3ee';

    const readAccent = () => { accent = getComputedStyle(canvas).getPropertyValue('--accent').trim() || accent; };
    const spawn = (now, spread) => ({
      x: GAP / 2 + Math.floor(Math.random() * columns) * GAP,
      y: GAP / 2 + Math.floor(Math.random() * rows) * GAP,
      start: now - (spread ? Math.random() * 3000 : 0),
      length: 1500 + Math.random() * 2000,
    });
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      columns = Math.ceil(width / GAP);
      rows = Math.ceil(height / GAP);
      const now = performance.now();
      lit = Array.from({ length: Math.round(columns * rows * SHARE) }, () => spawn(now, true));
    };

    const draw = (now) => {
      const centerX = width / 2;
      const centerY = height * 0.35;
      const reach = Math.hypot(width, height) * 0.6;
      context.clearRect(0, 0, width, height);
      context.fillStyle = accent;
      context.shadowColor = accent;
      context.shadowBlur = 4;
      lit.forEach((dot, index) => {
        const t = (now - dot.start) / dot.length;
        if (t >= 1) { lit[index] = spawn(now, false); return; }
        const fade = Math.max(0, 1 - Math.hypot(dot.x - centerX, dot.y - centerY) / reach);
        if (fade <= 0 || t < 0) return;
        context.globalAlpha = Math.sin(Math.PI * t) * fade * 0.7;
        context.beginPath();
        context.arc(dot.x, dot.y, 1.4, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;
    };

    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      if (document.hidden || now - last < FRAME_MS) return;
      last = now;
      draw(now);
    };

    resize();
    readAccent();
    frame = requestAnimationFrame(loop);
    window.addEventListener('resize', resize);
    // The colour is read only when the instrument changes, not on every frame.
    const observer = new MutationObserver(readAccent);
    observer.observe(canvas.closest('.app-root') ?? document.body, { attributes: true, attributeFilter: ['data-instrument'] });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="dot-grid pointer-events-none fixed inset-0 -z-10" />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
    </>
  );
}
