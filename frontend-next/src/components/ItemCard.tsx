'use client';

import { ArrowUpRight } from 'lucide-react';
import { PillBadge } from './PillBadge';
import { tagTone } from '@/lib/tags';
import { stripEmojis } from '@/lib/sanitize';

export interface PortfolioItem {
  id: number | string;
  type: string;
  title: string;
  subtitle?: string;
  category?: string;
  description: string;
  image_url?: string;
  github_url?: string;
  demo_url?: string;
  featured?: boolean;
  content?: Record<string, unknown> | string;
}

export function ItemCard({
  item,
  onViewCase,
}: {
  item: PortfolioItem;
  onViewCase: (item: PortfolioItem) => void;
}) {
  const title = stripEmojis(item.title);
  const subtitle = stripEmojis(item.subtitle || '');
  const category = stripEmojis(item.category || '');
  const description = stripEmojis(item.description || '');

  return (
    <article className={`item-card ${item.type}`}>
      <div className="item-card__meta">
        <PillBadge tone={tagTone(category)}>{category}</PillBadge>
        {subtitle && <span>{subtitle}</span>}
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      <div className="item-card__footer">
        <button className="case-link" type="button" onClick={() => onViewCase(item)}>
          <span>Voir les détails</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
