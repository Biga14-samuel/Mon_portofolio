'use client';

import { useState } from 'react';
import { ChevronDown, SearchX } from 'lucide-react';
import { PortfolioItem } from './ItemCard';
import { ProjectCard } from './ProjectCard';

const PAGE_SIZE = 6;
const PATTERN = ['medium', 'small', 'medium', 'large', 'small', 'medium'];

export function RealisationsSection({
  items,
  loading,
  title,
  emptyText,
  onViewCase,
}: {
  items: PortfolioItem[];
  loading: boolean;
  title: string;
  emptyText: string;
  onViewCase: (item: PortfolioItem) => void;
}) {
  const [displayedCount, setDisplayedCount] = useState(PAGE_SIZE);
  const visibleItems = items.slice(0, displayedCount);
  const hasMore = displayedCount < items.length;
  const remainingCount = items.length - displayedCount;

  return (
    <section className="content-section" id="realisations" aria-labelledby="realisations-title">
      <div className="section-heading">
        <h2 id="realisations-title">{title}</h2>
      </div>

      {loading ? (
        <div className="cards-grid" aria-label="Chargement des réalisations...">
          {[1, 2, 3].map((n) => (
            <div key={n} className="skeleton-card" style={{ borderRadius: 20, overflow: 'hidden' }}>
              <div className="skeleton-img skeleton-shimmer" style={{ height: 190, width: '100%' }} />
              <div className="skeleton-content" style={{ padding: 20, gap: 14 }}>
                <div className="skeleton-pill skeleton-shimmer" style={{ width: '75%', height: 22 }} />
                <div className="skeleton-pill skeleton-shimmer" style={{ width: '100%', height: 14 }} />
              </div>
            </div>
          ))}
        </div>
      ) : items.length > 0 ? (
        <div className="realisations-outer" aria-label="Grille des projets">
          <div className="cards-grid">
            {visibleItems.map((item, idx) => (
              <ProjectCard
                key={item.id}
                item={item}
                cardSize={item.featured ? 'large' : PATTERN[idx % PATTERN.length]}
                onViewCase={onViewCase}
              />
            ))}
          </div>

          {hasMore && (
            <div className="load-more-wrapper" aria-live="polite">
              <button
                className="load-more-btn"
                type="button"
                onClick={() => setDisplayedCount((c) => Math.min(c + PAGE_SIZE, items.length))}
              >
                <span>Voir plus</span>
                <span className="load-more-count">+{remainingCount}</span>
                <span className="load-more-icon">
                  <ChevronDown size={16} />
                </span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="empty-state-card">
          <SearchX className="empty-icon" size={48} />
          <p>{emptyText}</p>
        </div>
      )}
    </section>
  );
}
