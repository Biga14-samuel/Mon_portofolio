'use client';

import { useEffect, useState } from 'react';

interface VeilleItem {
  cveID: string;
  vendorProject: string;
  product: string;
  dateAdded: string;
  shortDescription: string;
  shortDescriptionFr?: string;
}

export function VeilleSection({
  locale,
  t,
  onHover,
  onClickSound,
}: {
  locale: 'fr' | 'en';
  t: (k: string) => string;
  onHover?: () => void;
  onClickSound?: () => void;
}) {
  const [items, setItems] = useState<VeilleItem[]>([]);
  const [sourceUrl, setSourceUrl] = useState(
    'https://www.cisa.gov/known-exploited-vulnerabilities-catalog'
  );
  const [updatedAt, setUpdatedAt] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/veille?limit=8')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setItems(Array.isArray(data.items) ? data.items : []);
        if (data.sourceUrl) setSourceUrl(data.sourceUrl);
        if (data.updatedAt) setUpdatedAt(data.updatedAt);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const updatedLabel = updatedAt
    ? new Date(updatedAt * 1000).toLocaleString(locale === 'en' ? 'en-US' : 'fr-FR')
    : '—';

  return (
    <section className="content-section watch-section" id="veille" aria-labelledby="veille-title">
      <div className="section-heading">
        <h2 id="veille-title">{t('sections.watch')}</h2>
      </div>
      <div className="veille-status-bar">
        <span>{t('watch.active')}</span>
        <span>
          {t('watch.last_update')} {updatedLabel}
        </span>
        <span>
          {items.length} {t('watch.displayed')}
        </span>
      </div>
      <div className="veille-grid">
        {items.map((item) => (
          <article key={item.cveID} className="veille-card">
            <div className="veille-card__top">
              <strong>{item.cveID}</strong>
              <span>{item.dateAdded}</span>
            </div>
            <h3>
              {item.vendorProject} {item.product}
            </h3>
            <p>
              {locale === 'fr' && item.shortDescriptionFr
                ? item.shortDescriptionFr
                : item.shortDescription}
            </p>
            <div className="veille-actions">
              <a
                href={sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="button secondary"
                onClick={onClickSound}
                onMouseEnter={onHover}
              >
                {t('watch.source')}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
