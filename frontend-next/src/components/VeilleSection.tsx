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

export function VeilleSection({ locale }: { locale: 'fr' | 'en' }) {
  const [items, setItems] = useState<VeilleItem[]>([]);
  const [sourceUrl, setSourceUrl] = useState(
    'https://www.cisa.gov/known-exploited-vulnerabilities-catalog'
  );
  const [updatedAt, setUpdatedAt] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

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
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updatedLabel = updatedAt
    ? new Date(updatedAt * 1000).toLocaleString(locale === 'en' ? 'en-US' : 'fr-FR')
    : '—';

  return (
    <section id="veille" className="mx-auto w-[min(1200px,calc(100%-32px))] py-12">
      <div className="mb-8 border-b border-white/10 pb-4">
        <h2 className="text-3xl font-extrabold tracking-tight text-white">
          {locale === 'en' ? 'Automated Threat Watch' : 'Veille automatique'}
        </h2>
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#111827] px-5 py-3.5 text-sm font-semibold text-slate-300">
        <span>{locale === 'en' ? 'Active monitoring (CISA KEV)' : 'Surveillance active (CISA KEV)'}</span>
        <span>
          {locale === 'en' ? 'Last update:' : 'Dernière mise à jour :'} {updatedLabel}
        </span>
        <span>
          {items.length} {locale === 'en' ? 'vulnerabilities displayed' : 'vulnérabilités affichées'}
        </span>
      </div>

      {loading ? (
        <div className="grid gap-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 animate-pulse rounded-2xl border border-white/10 bg-[#111827]" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4">
          {items.map((item) => (
            <article
              key={item.cveID}
              className="rounded-2xl border border-white/10 bg-[#111827] p-6 transition hover:border-[#ff7844]/40"
            >
              <div className="mb-2 flex items-center justify-between gap-4 text-sm text-slate-400">
                <strong className="font-mono text-[#ff7844]">{item.cveID}</strong>
                <span>{item.dateAdded}</span>
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">
                {item.vendorProject} {item.product}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-slate-300">
                {locale === 'fr' && item.shortDescriptionFr
                  ? item.shortDescriptionFr
                  : item.shortDescription}
              </p>
              <a
                href={sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center rounded-full border border-white/15 px-4 text-sm font-semibold text-slate-200 transition hover:border-[#ff7844] hover:text-white"
              >
                {locale === 'en' ? 'Official source' : 'Source officielle'}
              </a>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
