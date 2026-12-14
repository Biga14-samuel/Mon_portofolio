import { NextResponse } from 'next/server';

const CISA_URL =
  'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json';
const TRANSLATE_URL = 'https://translate.googleapis.com/translate_a/single';
const MYMEMORY_URL = 'https://api.mymemory.translated.net/get';

const frCache = new Map<string, string>();

interface CisaVuln {
  cveID?: string;
  vendorProject?: string;
  product?: string;
  vulnerabilityName?: string;
  dateAdded?: string;
  shortDescription?: string;
  requiredAction?: string;
  dueDate?: string;
}

async function translateToFrench(cveId: string, text: string): Promise<string> {
  if (!text) return '';
  if (cveId && frCache.has(cveId)) return frCache.get(cveId)!;

  let translated = '';
  try {
    const url = `${TRANSLATE_URL}?client=gtx&sl=en&tl=fr&dt=t&q=${encodeURIComponent(text)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(2500) });
    if (res.ok) {
      const json = (await res.json()) as [Array<[string]>];
      translated = (json[0] || [])
        .map((seg) => seg?.[0] || '')
        .join('')
        .trim();
    }
  } catch {
    // Fallback to MyMemory below
  }

  if (!translated || translated === text) {
    try {
      const url = `${MYMEMORY_URL}?q=${encodeURIComponent(text.slice(0, 500))}&langpair=en|fr`;
      const res = await fetch(url, { signal: AbortSignal.timeout(2500) });
      if (res.ok) {
        const json = (await res.json()) as { responseData?: { translatedText?: string } };
        const mm = json.responseData?.translatedText?.trim() || '';
        if (mm && mm.toUpperCase() !== 'NO QUERY SPECIFIED') {
          translated = mm;
        }
      }
    } catch {
      // Fallback to English source
    }
  }

  if (translated && translated !== text && cveId) {
    frCache.set(cveId, translated);
  }
  return translated || text;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawLimit = Number(searchParams.get('limit') || '8');
  const limit = Math.max(1, Math.min(Number.isFinite(rawLimit) ? rawLimit : 8, 12));

  try {
    const res = await fetch(CISA_URL, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 120 },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      return NextResponse.json({ items: [], sourceUrl: CISA_URL, stale: true }, { status: 502 });
    }

    const data = (await res.json()) as { vulnerabilities?: CisaVuln[] };
    const sorted = (data.vulnerabilities || [])
      .filter((v): v is CisaVuln => Boolean(v && typeof v === 'object'))
      .sort((a, b) => {
        const dateCmp = (b.dateAdded || '').localeCompare(a.dateAdded || '');
        return dateCmp !== 0 ? dateCmp : (b.cveID || '').localeCompare(a.cveID || '');
      })
      .slice(0, limit);

    const frDescs = await Promise.all(
      sorted.map((v) => translateToFrench(v.cveID || '', v.shortDescription || ''))
    );

    const items = sorted.map((v, idx) => ({
      cveID: v.cveID || '',
      vendorProject: v.vendorProject || '',
      product: v.product || '',
      vulnerabilityName: v.vulnerabilityName || '',
      dateAdded: v.dateAdded || '',
      shortDescription: v.shortDescription || '',
      shortDescriptionFr: frDescs[idx] || v.shortDescription || '',
      requiredAction: v.requiredAction || '',
      dueDate: v.dueDate || '',
    }));

    return NextResponse.json({
      items,
      sourceUrl: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
      updatedAt: Math.floor(Date.now() / 1000),
      stale: false,
    });
  } catch {
    return NextResponse.json({ items: [], sourceUrl: CISA_URL, stale: true }, { status: 502 });
  }
}
