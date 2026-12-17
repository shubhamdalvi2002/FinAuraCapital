import React, { useEffect, useRef } from 'react';

export const HeroBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, parent.offsetWidth * dpr);
      canvas.height = Math.max(1, parent.offsetHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const particles = Array.from({ length: 72 }, (_, idx) => ({
      angle: (idx / 72) * Math.PI * 2,
      radius: 90 + ((idx * 37) % 280),
      size: 1.2 + ((idx * 13) % 18) / 10,
      speed: 0.0008 + ((idx * 7) % 10) * 0.00018,
      alpha: 0.18 + ((idx * 11) % 35) / 100,
    }));

    let tick = 0;

    const renderFrame = () => {
      const w = canvas.parentElement?.offsetWidth || 800;
      const h = canvas.parentElement?.offsetHeight || 600;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // Subtle concentric orbital rings
      [150, 235, 320].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(201, 168, 76, ${0.12 - idx * 0.03})`;
        ctx.lineWidth = idx === 0 ? 1.2 : 0.8;
        ctx.stroke();
      });

      // Ambient gold particles
      for (const p of particles) {
        const theta = p.angle + tick * p.speed * 60;
        const x = cx + Math.cos(theta) * p.radius * (w < 640 ? 0.65 : 1);
        const y = cy + Math.sin(theta) * p.radius * 0.65;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${p.alpha})`;
        ctx.fill();
      }
    };

    const animate = () => {
      tick += 0.016;
      renderFrame();
      animationFrameId = requestAnimationFrame(animate);
    };

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      animate();
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-gold/10 dark:bg-gold/8 blur-[120px]" />
      <canvas ref={canvasRef} className="w-full h-full block opacity-85" />
    </div>
  );
};
