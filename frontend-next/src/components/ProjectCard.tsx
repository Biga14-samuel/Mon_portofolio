'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, FileText, Github } from 'lucide-react';
import { PortfolioItem } from './ItemCard';
import { stripEmojis } from '@/lib/sanitize';
import { tagTone } from '@/lib/tags';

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

const TONE_COLORS: Record<string, { bg: string; color: string }> = {
  'tag-cyber': { bg: 'rgba(176, 0, 75, 0.12)', color: '#f43f5e' },
  'tag-network': { bg: 'rgba(0, 90, 156, 0.12)', color: '#38bdf8' },
  'tag-system': { bg: 'rgba(31, 122, 63, 0.12)', color: '#34d399' },
  'tag-web': { bg: 'rgba(122, 61, 184, 0.12)', color: '#a855f7' },
  'tag-data': { bg: 'rgba(0, 108, 112, 0.12)', color: '#2dd4bf' },
  'tag-method': { bg: 'rgba(154, 77, 0, 0.12)', color: '#fb923c' },
  'tag-design': { bg: 'rgba(194, 59, 34, 0.12)', color: '#f87171' },
  'tag-learning': { bg: 'rgba(77, 95, 0, 0.12)', color: '#a3e635' },
  neutral: { bg: 'rgba(110, 94, 91, 0.15)', color: '#94a3b8' },
};

export function ProjectCard({
  item,
  cardSize = 'medium',
  onViewCase,
}: {
  item: PortfolioItem;
  cardSize?: string;
  onViewCase: (item: PortfolioItem) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const content = useMemo(() => parseContent(item.content), [item.content]);
  const title = stripEmojis(item.title);
  const subtitle = stripEmojis(item.subtitle || '');
  const category = stripEmojis(item.category || '');
  const description = stripEmojis(item.description || '');
  const isSoc = title.toLowerCase().includes('soc') || category.toLowerCase().includes('cyber');

  const images = useMemo(() => {
    const list: string[] = [];
    if (item.image_url) list.push(item.image_url);
    if (Array.isArray(content.gallery)) {
      for (const g of content.gallery) {
        if (typeof g === 'string' && !list.includes(g)) list.push(g);
      }
    }
    if (list.length === 0) list.push('/soc/soc-architecture.webp');
    return list;
  }, [item.image_url, content]);

  const techBadges = useMemo(() => {
    if (Array.isArray(content.stack)) return content.stack.map(String).slice(0, 6);
    if (Array.isArray(content.tags)) return content.tags.map(String).slice(0, 6);
    return [];
  }, [content]);

  const pdfUrl = typeof content.pdf_url === 'string' ? content.pdf_url : '';
  const badgeStyle = TONE_COLORS[tagTone(category)] || TONE_COLORS.neutral;

  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => {
      setImgIdx((prev) => (prev + 1) % images.length);
    }, 3800);
    return () => clearInterval(id);
  }, [images.length]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: Number((-py * 5).toFixed(2)), y: Number((px * 5).toFixed(2)) });
  };

  return (
    <article
      className={`project-card project-card--${cardSize} ${item.featured ? 'project-card--featured' : ''}`}
      style={
        hovered
          ? { transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-6px) scale(1.012)` }
          : undefined
      }
      onMouseEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ x: 0, y: 0 });
      }}
    >
      <div className="project-card__visual">
        <img
          src={images[imgIdx]}
          alt={`Visuel du projet ${title}`}
          className="project-card__image"
          loading="lazy"
        />
        <div className="project-card__overlay" aria-hidden="true">
          <div className="project-card__overlay-inner">
            <p className="project-card__overlay-desc">{description}</p>
            {techBadges.length > 0 && (
              <div className="project-card__overlay-tools">
                {techBadges.slice(0, 5).map((t) => (
                  <span key={t} className="project-card__tool-chip">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        {isSoc && <div className="project-card__soc-pulse" aria-hidden="true" />}
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span
            className="project-card__category-badge"
            style={{ background: badgeStyle.bg, color: badgeStyle.color }}
          >
            {category || 'Projet'}
          </span>
          {subtitle && <span className="project-card__subtitle">{subtitle}</span>}
        </div>

        <h3 className="project-card__title">{title}</h3>

        {techBadges.length > 0 && (
          <div className="project-card__tech-badges" aria-label="Technologies utilisées">
            {techBadges.map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="project-card__actions">
          <div className="project-card__links">
            {item.github_url && (
              <a
                href={item.github_url}
                target="_blank"
                rel="noreferrer"
                className="project-card__link"
              >
                <Github size={14} aria-hidden="true" /> Code
              </a>
            )}
            {item.demo_url && (
              <a
                href={item.demo_url}
                target="_blank"
                rel="noreferrer"
                className="project-card__link"
              >
                <ExternalLink size={14} aria-hidden="true" /> Démo
              </a>
            )}
            {pdfUrl && (
              <a href={pdfUrl} target="_blank" rel="noreferrer" className="project-card__link">
                <FileText size={14} aria-hidden="true" /> PDF
              </a>
            )}
          </div>

          <button className="project-card__cta" type="button" onClick={() => onViewCase(item)}>
            <span>Voir le projet</span>
            <span className="project-card__cta-icon">
              <ArrowUpRight size={14} />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
