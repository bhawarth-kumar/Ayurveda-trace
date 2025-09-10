import { useEffect, useRef } from "react";

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);
  const particlesRef = useRef<{ x: number; y: number; vx: number; vy: number; r: number; leaf?: boolean }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    function hslWithAlpha(token: string, alpha: number) {
      const val = getComputedStyle(document.documentElement)
        .getPropertyValue(token)
        .trim();
      if (!val) return `rgba(34,197,94,${alpha})`;
      // token values are like "145 45% 28%"
      return `hsl(${val} / ${alpha})`;
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      const { offsetWidth: w, offsetHeight: h } = canvas;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const count = Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 18000) + 40;
    particlesRef.current = new Array(count).fill(0).map(() => ({
      x: rand(0, canvas.offsetWidth),
      y: rand(0, canvas.offsetHeight),
      vx: rand(-0.3, 0.3),
      vy: rand(-0.3, 0.3),
      r: rand(1, 2.2),
      leaf: Math.random() < 0.12,
    }));

    function draw() {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (p.leaf) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(((p.x + p.y) / 80) % (Math.PI * 2));
          ctx.fillStyle = `hsl(${getComputedStyle(document.documentElement)
            .getPropertyValue("--leaf")
            .trim() || "145 60% 35%"})`;
          ctx.beginPath();
          ctx.moveTo(0, -6);
          ctx.quadraticCurveTo(8, -2, 0, 8);
          ctx.quadraticCurveTo(-8, -2, 0, -6);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = hslWithAlpha("--primary", 0.8);
          ctx.fill();
        }
      }

      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const a = particlesRef.current[i];
          const b = particlesRef.current[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.strokeStyle = hslWithAlpha("--primary", 0.15 * (1 - dist / 100));
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      animationRef.current = requestAnimationFrame(draw);
    }

    draw();

    window.addEventListener("resize", resize);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full opacity-[0.6] [filter:blur(0.2px)]"
      aria-hidden
    />
  );
}
