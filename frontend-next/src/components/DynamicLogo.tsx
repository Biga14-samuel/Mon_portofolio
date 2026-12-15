'use client';

import { useEffect, useState } from 'react';

const SHAPE_TYPES = ['circle', 'square', 'diamond', 'dot'] as const;
const COLOR_TYPES = ['orange', 'orange-light', 'aubergine', 'snow'] as const;

const COLOR_MAP: Record<string, string> = {
  orange: '#e95420',
  'orange-light': '#ff7844',
  aubergine: '#a78bfa',
  snow: '#f8fafc',
};

const SHAPE_STYLES: Record<string, React.CSSProperties> = {
  circle: { width: 20, height: 20, borderRadius: '50%' },
  square: { width: 20, height: 20, borderRadius: 5 },
  diamond: { width: 17, height: 17, borderRadius: 5, transform: 'rotate(45deg)' },
  dot: { width: 10, height: 10, borderRadius: '50%' },
};

const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];

export function DynamicLogo() {
  const [shapes, setShapes] = useState<string[]>(['diamond', 'circle', 'dot']);
  const [colors, setColors] = useState<string[]>(['orange', 'orange-light', 'snow']);

  const scramble = () => {
    setShapes([pick(SHAPE_TYPES), pick(SHAPE_TYPES), pick(SHAPE_TYPES)]);
    setColors([pick(COLOR_TYPES), pick(COLOR_TYPES), pick(COLOR_TYPES)]);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (!document.hidden) scramble();
    }, 2000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        height: 40,
        width: 76,
        cursor: 'pointer',
        flexShrink: 0,
      }}
      onMouseEnter={scramble}
      onClick={scramble}
      aria-hidden="true"
    >
      {shapes.map((shape, idx) => (
        <div
          key={idx}
          style={{
            ...SHAPE_STYLES[shape],
            backgroundColor: COLOR_MAP[colors[idx]],
            transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        />
      ))}
    </div>
  );
}
