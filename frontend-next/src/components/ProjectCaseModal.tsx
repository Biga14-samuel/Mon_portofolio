'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ExternalLink, FileText, Github, X } from 'lucide-react';
import { PortfolioItem } from './ItemCard';
import { SocTopology3D } from './SocTopology3D';
import { ImageLightbox } from './ImageLightbox';
import { stripEmojis } from '@/lib/sanitize';

function parseContent(raw: PortfolioItem['content']): Record<string, unknown> {
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  return raw;
}

export function ProjectCaseModal({
  item,
  locale,
  onClose,
}: {
  item: PortfolioItem;
  locale: 'fr' | 'en';
  onClose: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number; title: string } | null>(null);

  useEffect(() => {
    document.body.classList.add('project-fullpage-open');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !lightbox) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('project-fullpage-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, onClose]);

  const content = parseContent(item.content);
  const title = stripEmojis(item.title);
  const category = stripEmojis(item.category || 'Projet');
  const description = stripEmojis(item.description || '');
  const isSoc = title.toLowerCase().includes('soc') || category.toLowerCase().includes('cyber');
  const stack = Array.isArray(content.stack) ? content.stack.map(String) : [];
  const steps = Array.isArray(content.steps) ? content.steps : [];
  const pdfUrl =
    typeof content.pdf_url === 'string'
      ? content.pdf_url
      : isSoc
        ? '/Memoire_SOC_PANESS_Samnick_Biga.pdf'
        : '';

  const gallery: string[] = [];
  if (item.image_url) gallery.push(item.image_url);
  if (Array.isArray(content.gallery)) {
    for (const g of content.gallery) {
      if (typeof g === 'string' && !gallery.includes(g)) gallery.push(g);
    }
  }
  if (isSoc && gallery.length === 0) {
    gallery.push(
      '/soc/soc-architecture.webp',
      '/soc/wazuh-dashboard.webp',
      '/soc/yara-terminal.webp',
      '/soc/shuffle-soar.webp'
    );
  }

  return (
    <div
      className="project-fullscreen-page"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onScroll={(e) => {
        const el = e.currentTarget;
        const max = el.scrollHeight - el.clientHeight;
        setProgress(max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 0);
      }}
    >
      <div className="project-fullpage__progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <header className="project-fullpage__header">
        <div className="project-fullpage__header-inner">
          <button className="project-fullpage__back-btn" type="button" onClick={onClose}>
            <ArrowLeft size={16} />
            <span>{locale === 'en' ? 'Back to projects' : 'Retour aux réalisations'}</span>
          </button>

          <div className="project-fullpage__header-title">
            <span className="project-fullpage__header-pill">{category}</span>
            <span className="project-fullpage__header-name">{title}</span>
          </div>

          <div className="project-fullpage__header-actions">
            {item.github_url && (
              <a
                href={item.github_url}
                target="_blank"
                rel="noreferrer"
                className="fullpage-action-btn"
              >
                <Github size={15} />
                <span>Code</span>
              </a>
            )}
            {item.demo_url && (
              <a
                href={item.demo_url}
                target="_blank"
                rel="noreferrer"
                className="fullpage-action-btn"
              >
                <ExternalLink size={15} />
                <span>Démo</span>
              </a>
            )}
            {pdfUrl && (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="fullpage-action-btn fullpage-action-btn--primary"
              >
                <FileText size={15} />
                <span>PDF</span>
              </a>
            )}
            <button
              className="project-fullpage__close-btn"
              type="button"
              aria-label="Fermer"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>
        </div>
      </header>

      <div className="project-fullpage__body">
        <section className="project-fullpage__hero">
          <div className="project-fullpage__hero-copy">
            <h1 className="project-fullpage__title">{title}</h1>
            <p className="project-fullpage__desc">{description}</p>
            {stack.length > 0 && (
              <div className="project-fullpage__stack-pills">
                {stack.map((tech) => (
                  <span key={tech} className="fullpage-stack-pill">
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="project-fullpage__hero-visual">
            {isSoc ? (
              <SocTopology3D locale={locale} />
            ) : gallery[0] ? (
              <img
                src={gallery[0]}
                alt={title}
                onClick={() => setLightbox({ images: gallery, index: 0, title })}
                style={{ cursor: 'zoom-in' }}
              />
            ) : null}
          </div>
        </section>

        {gallery.length > 0 && (
          <section className="project-fullpage__gallery">
            <div className="cards-grid">
              {gallery.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setLightbox({ images: gallery, index: i, title })}
                  className="project-fullpage__card"
                  style={{ padding: 0, overflow: 'hidden', cursor: 'zoom-in' }}
                >
                  <img
                    src={img}
                    alt={`${title} — ${i + 1}`}
                    style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }}
                  />
                </button>
              ))}
            </div>
          </section>
        )}

        {steps.length > 0 && (
          <section className="project-fullpage__timeline">
            {steps.map((step, i) => {
              const s = step as { title?: string; description?: string };
              return (
                <div key={i} className="project-fullpage__step">
                  <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                  <div className="step-content">
                    <h2>{s.title || `Étape ${i + 1}`}</h2>
                    <p>{s.description || ''}</p>
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </div>

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          initialIndex={lightbox.index}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}
