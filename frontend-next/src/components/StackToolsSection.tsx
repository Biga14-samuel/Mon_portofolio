'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, ShieldAlert, Terminal, X } from 'lucide-react';
import { PortfolioItem } from './ItemCard';

export function StackToolsSection({
  items,
  realisations,
  loading,
  emptyText,
  locale,
  t,
  onViewCase,
}: {
  items: PortfolioItem[];
  realisations: PortfolioItem[];
  loading: boolean;
  emptyText: string;
  locale: 'fr' | 'en';
  t: (k: string) => string;
  onViewCase: (item: PortfolioItem) => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = q
      ? items.filter(
          (it) =>
            it.title.toLowerCase().includes(q) ||
            (it.description || '').toLowerCase().includes(q) ||
            (it.category || '').toLowerCase().includes(q)
        )
      : items;

    if (!filtered.length) return [];

    const mainTitle = realisations[0]?.title || (locale === 'en' ? 'Operational Skills & Lab' : 'Compétences & Lab SOC');
    return [
      {
        id: 'main-stack',
        title: mainTitle,
        badge: locale === 'en' ? 'Verified in production & lab' : 'Validé en lab & production',
        items: filtered,
      },
    ];
  }, [items, realisations, searchQuery, locale]);

  return (
    <section className="content-section stack-section blueprint-bg" id="competences" aria-labelledby="competences-title">
      <div className="stack-heading">
        <div>
          <span className="stack-badge">
            <Terminal size={14} aria-hidden="true" />
            {t('sections.stack_by_project')}
          </span>
          <h2 id="competences-title">
            <span>{t('sections.stack')}</span>
          </h2>
        </div>
        <p className="stack-intro">{t('sections.stack_intro')}</p>
      </div>

      <div className="stack-search-bar-wrapper">
        <div className="stack-search-bar">
          <Search size={16} className="search-icon" aria-hidden="true" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            type="text"
            placeholder={t('sections.stack_search_placeholder')}
            aria-label={t('sections.stack_search_label')}
          />
          {searchQuery && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => setSearchQuery('')}
              aria-label="Effacer la recherche"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="stack-active-container">
          <div className="skeleton-card" style={{ padding: 24, height: 180 }} />
        </div>
      ) : filteredGroups.length > 0 ? (
        <div className="stack-active-container">
          {filteredGroups.map((group) => (
            <div key={group.id} className="stack-group-block">
              <div className="stack-realization-banner">
                <div className="realization-banner-title">
                  <ShieldAlert size={20} className="realization-icon" aria-hidden="true" />
                  <div>
                    <h3 className="realization-title-text">{group.title}</h3>
                    <span className="realization-badge-pill">{group.badge}</span>
                  </div>
                </div>
                <span className="realization-count-badge">
                  {group.items.length}{' '}
                  {locale === 'en'
                    ? group.items.length > 1
                      ? 'skills'
                      : 'skill'
                    : group.items.length > 1
                      ? 'compétences'
                      : 'compétence'}
                </span>
              </div>

              <div className="stack-compact-grid">
                {group.items.map((item) => (
                  <div key={item.id} className="stack-compact-card-wrapper">
                    <button
                      className="stack-compact-card"
                      type="button"
                      aria-label={`Consulter la fiche technique : ${item.title}`}
                      onClick={() => onViewCase(item)}
                    >
                      <div className="compact-card-main">
                        <div className="compact-card-top">
                          <h4 className="compact-card-title">{item.title}</h4>
                          <span className="pulse-dot" />
                        </div>
                        {item.subtitle && <span className="compact-card-sub">{item.subtitle}</span>}
                      </div>
                      <div className="compact-card-action">
                        <span>{t('sections.skill_detail')}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : searchQuery ? (
        <div className="stack-no-results glass-card">
          <Search size={32} className="empty-search-icon" />
          <h3>
            {locale === 'en'
              ? `No skill found for "${searchQuery}"`
              : `Aucune compétence trouvée pour "${searchQuery}"`}
          </h3>
          <button type="button" className="button secondary" onClick={() => setSearchQuery('')}>
            {locale === 'en' ? 'Reset search' : 'Réinitialiser la recherche'}
          </button>
        </div>
      ) : (
        <div className="stack-no-results glass-card">
          <Search size={32} className="empty-search-icon" />
          <p>{emptyText}</p>
        </div>
      )}
    </section>
  );
}
