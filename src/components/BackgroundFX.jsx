import { useEffect, useRef } from 'react';

/**
 * Futuristic yet minimalist ambient backdrop: soft purple/blue/cyan mesh orbs,
 * subtle architectural grid, and lightweight drifting particles on canvas.
 */
export default function BackgroundFX({ isDark }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    let rafId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(48, Math.max(20, Math.floor((width * height) / 36000)));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
      r: Math.random() * 1.5 + 0.6,
      hue: Math.random() > 0.5 ? '56, 189, 248' : Math.random() > 0.5 ? '129, 140, 248' : '168, 85, 247',
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = 130;
      const dotAlpha = isDark ? 0.45 : 0.28;
      const lineAlpha = isDark ? 0.09 : 0.06;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${dotAlpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * lineAlpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient gradient orbs */}
      <div
        className="absolute -left-32 -top-40 h-[520px] w-[520px] rounded-full blur-[120px] transition-opacity duration-500 animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.42) 0%, transparent 70%)',
          opacity: isDark ? 0.45 : 0.28,
        }}
      />
      <div
        className="absolute -right-36 top-[12%] h-[560px] w-[560px] rounded-full blur-[130px] transition-opacity duration-500 animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.38) 0%, transparent 70%)',
          opacity: isDark ? 0.4 : 0.22,
          animationDelay: '-3s',
        }}
      />
      <div
        className="absolute bottom-[6%] left-[24%] h-[480px] w-[480px] rounded-full blur-[130px] transition-opacity duration-500 animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.36) 0%, transparent 70%)',
          opacity: isDark ? 0.35 : 0.2,
          animationDelay: '-5.5s',
        }}
      />

      {/* Architectural grid */}
      <div className="bg-grid-pattern absolute inset-0" />

      {/* Subtle particle constellation */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
