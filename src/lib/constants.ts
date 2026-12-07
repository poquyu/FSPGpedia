export const CATEGORIES = [
  {
    slug: 'small-choir',
    label: 'Small Choir',
    shortLabel: 'Small Choir',
    group: 'pinned' as const,
  },
  {
    slug: 'big-choir',
    label: 'Big Choir',
    shortLabel: 'Big Choir',
    group: 'pinned' as const,
  },
  {
    slug: 'vocal-group',
    label: 'Vocal Group',
    shortLabel: 'Vocal Group',
    group: 'pinned' as const,
  },
  {
    slug: 'band-rohani',
    label: 'Band Rohani',
    shortLabel: 'Band Rohani',
    group: 'secondary' as const,
  },
  {
    slug: 'ccpg',
    label: 'CCPG',
    shortLabel: 'CCPG',
    group: 'secondary' as const,
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]['slug'];

export const SERI_LIST = [
  { slug: 'seri-s', code: 'S', label: 'Seri S' },
  { slug: 'seri-a1', code: 'A1', label: 'Seri A1' },
  { slug: 'seri-a', code: 'A', label: 'Seri A' },
  { slug: 'seri-b', code: 'B', label: 'Seri B' },
] as const;

export type SeriSlug = (typeof SERI_LIST)[number]['slug'];
export type SeriCode = (typeof SERI_LIST)[number]['code'];

export const EDITIONS = [
  { year: 2026, status: 'active' as const, label: '2026 (Aktif)' },
  { year: 2025, status: 'pending' as const, label: '2025' },
  { year: 2024, status: 'pending' as const, label: '2024' },
  { year: 2023, status: 'pending' as const, label: '2023' },
] as const;

export function getCategoryMeta(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getSeriMetaBySlug(slug: string) {
  return SERI_LIST.find((s) => s.slug === slug);
}

export function getSeriSlugFromCode(code: string): SeriSlug {
  const match = SERI_LIST.find((s) => s.code === code);
  return match ? match.slug : 'seri-s';
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || path === '/') {
    return base ? `${base}/` : '/';
  }
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
