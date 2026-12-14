'use client';

import { useEffect, useRef } from 'react';

const PALETTE_LIGHT = [
  { color: '#E95420', weight: 30 },
  { color: '#F7A16E', weight: 15 },
  { color: '#2C001E', weight: 20 },
  { color: '#77216F', weight: 25 },
  { color: '#AEA79F', weight: 10 },
];

const PALETTE_DARK = [
  { color: '#FF7844', weight: 32 },
  { color: '#F7A16E', weight: 18 },
  { color: '#64748B', weight: 28 },
  { color: '#94A3B8', weight: 22 },
];

function buildWeightedList(entries: Array<{ color: string; weight: number }>): string[] {
  const list: string[] = [];
  for (const { color, weight } of entries) {
    for (let i = 0; i < weight; i++) list.push(color);
  }
  return list;
}

const listLight = buildWeightedList(PALETTE_LIGHT);
const listDark = buildWeightedList(PALETTE_DARK);

const MOUSE_RADIUS = 150;
const REPULSION_FORCE = 0.04;
const RETURN_SPEED = 0.06;

class Stick {
  x = 0;
  y = 0;
  vxNatural = 0;
  vyNatural = 0;
  vx = 0;
  vy = 0;
  length = 8;
  lineWidth = 2;
  rotation = 0;
  dRotation = 0;
  color = '#FF7844';
  alpha = 0.6;

  constructor(w: number, h: number, dark: boolean) {
    this.init(w, h, dark);
  }

  init(w: number, h: number, dark: boolean) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.15 + Math.random() * 0.35;
    this.vxNatural = Math.cos(angle) * speed;
    this.vyNatural = Math.sin(angle) * speed;
    this.vx = this.vxNatural;
    this.vy = this.vyNatural;
    this.length = 6 + Math.random() * 8;
    this.lineWidth = 1.5 + Math.random();
    this.rotation = Math.random() * Math.PI * 2;
    this.dRotation = (Math.random() - 0.5) * 0.006;
    const list = dark ? listDark : listLight;
    this.color = list[Math.floor(Math.random() * list.length)];
    this.alpha = 0.35 + Math.random() * 0.5;
  }

  update(w: number, h: number, mx: number, my: number) {
    this.rotation += this.dRotation;
    const dx = this.x - mx;
    const dy = this.y - my;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < MOUSE_RADIUS && dist > 0) {
      const force = (1 - dist / MOUSE_RADIUS) * REPULSION_FORCE;
      this.vx += (dx / dist) * force;
      this.vy += (dy / dist) * force;
    }
    this.vx += (this.vxNatural - this.vx) * RETURN_SPEED;
    this.vy += (this.vyNatural - this.vy) * RETURN_SPEED;
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < -20) this.x = w + 20;
    else if (this.x > w + 20) this.x = -20;
    if (this.y < -20) this.y = h + 20;
    else if (this.y > h + 20) this.y = -20;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const half = this.length / 2;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.globalAlpha = this.alpha;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = this.lineWidth;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-half, 0);
    ctx.lineTo(half, 0);
    ctx.stroke();
    ctx.restore();
  }
}

export function AntigravityBackground({ isDark }: { isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let particles: Stick[] = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = W < 768 || window.matchMedia('(pointer: coarse)').matches;
      const target = isMobile
        ? Math.round(Math.min(45, Math.max(20, (W * H) / 16000)))
        : Math.round(Math.min(160, Math.max(70, (W * H) / 6000)));
      particles = Array.from({ length: target }, () => new Stick(W, H, isDark));
    };

    const animate = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, W, H);
        for (const p of particles) {
          p.update(W, H, mouseX, mouseY);
          p.draw(ctx);
        }
      }
      raf = requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const onMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
}
