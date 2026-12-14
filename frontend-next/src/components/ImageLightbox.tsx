'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

export function ImageLightbox({
  images,
  initialIndex = 0,
  title = '',
  onClose,
}: {
  images: string[];
  initialIndex?: number;
  title?: string;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) setIdx((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft' && images.length > 1) setIdx((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length, onClose]);

  if (!images.length) return null;

  return (
    <div
      className="fixed inset-0 z-[3500] flex flex-col items-center justify-center bg-[#060911]/92 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Aperçu image'}
      onClick={onClose}
    >
      <div
        className="mb-4 flex w-full max-w-5xl items-center justify-between gap-4 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="truncate text-sm font-bold">{title}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10"
            aria-label="Dézoomer"
          >
            <ZoomOut size={16} />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.5, z + 0.2))}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10"
            aria-label="Zoomer"
          >
            <ZoomIn size={16} />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10"
            aria-label="Réinitialiser"
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10"
            aria-label="Fermer"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div
        className="relative flex max-h-[82vh] max-w-5xl items-center justify-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => setIdx((i) => (i - 1 + images.length) % images.length)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 text-white"
            aria-label="Précédent"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        <img
          src={images[idx]}
          alt={title || 'Capture'}
          style={{ transform: `scale(${zoom})`, transition: 'transform 0.2s ease' }}
          className="max-h-[80vh] max-w-full rounded-2xl border border-white/15 object-contain shadow-2xl"
        />
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => setIdx((i) => (i + 1) % images.length)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 text-white"
            aria-label="Suivant"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
