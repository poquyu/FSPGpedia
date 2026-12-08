export interface TierOption {
  slug: string;
  code: 'S' | 'A1' | 'A' | 'B' | 'Umum' | 'Male' | 'Female';
  label: string;
}

export const TIERS = {
  S: { slug: 'seri-s', code: 'S', label: 'Seri S' },
  A1: { slug: 'seri-a1', code: 'A1', label: 'Seri A1' },
  A: { slug: 'seri-a', code: 'A', label: 'Seri A' },
  B: { slug: 'seri-b', code: 'B', label: 'Seri B' },
  Umum: { slug: 'umum', code: 'Umum', label: 'Umum' },
  Male: { slug: 'male', code: 'Male', label: 'Male' },
  Female: { slug: 'female', code: 'Female', label: 'Female' },
} as const satisfies Record<string, TierOption>;

export type TierCode = keyof typeof TIERS;
export type TierSlug = (typeof TIERS)[TierCode]['slug'];

export interface CategoryMeta {
  slug:
    | 'small-choir'
    | 'big-choir'
    | 'vocal-group'
    | 'equal-choir'
    | 'ccpg'
    | 'band-rohani'
    | 'teater-rohani'
    | 'tarian-kreatif'
    | 'rebana'
    | 'banners'
    | 'youth-singer';
  label: string;
  description?: string;
  group: 'pinned' | 'secondary';
  divisionLabel: string;
  divisionSummary?: string;
  tiers: readonly TierOption[];
}

export const CATEGORIES: readonly CategoryMeta[] = [
  {
    slug: 'small-choir',
    label: 'Small Choir',
    description: '20–40 penyanyi (+ 1 dirigen/pengiring) · Paduan suara campuran (SATB)',
    group: 'pinned',
    divisionLabel: 'Seri',
    divisionSummary: 'Seri S · A1 · A · B',
    tiers: [TIERS.S, TIERS.A1, TIERS.A, TIERS.B],
  },
  {
    slug: 'big-choir',
    label: 'Big Choir',
    description: '41–80 penyanyi (+ 1 dirigen/pengiring) · Paduan suara campuran (SATB)',
    group: 'pinned',
    divisionLabel: 'Seri',
    divisionSummary: 'Seri S · A · B',
    tiers: [TIERS.S, TIERS.A, TIERS.B],
  },
  {
    slug: 'vocal-group',
    label: 'Vocal Group',
    description: '6–12 penyanyi (+ 1–3 pengiring) · Male / Female / Mix',
    group: 'pinned',
    divisionLabel: 'Seri',
    divisionSummary: 'Seri S · A1 · A · B',
    tiers: [TIERS.S, TIERS.A1, TIERS.A, TIERS.B],
  },
  {
    slug: 'equal-choir',
    label: 'Equal Choir',
    description: '20–40 penyanyi (+ 1 dirigen/pengiring) · Paduan suara sejenis (TTBB / SSAA)',
    group: 'secondary',
    divisionLabel: 'Kategori',
    tiers: [TIERS.Umum],
  },
  {
    slug: 'ccpg',
    label: 'CCPG',
    description: 'Cerdas Cermat Pemuda GMIM · Maks. 3 orang/regu (maks. 2 regu/jemaat)',
    group: 'pinned',
    divisionLabel: 'Seri',
    divisionSummary: 'Seri A · B',
    tiers: [TIERS.A, TIERS.B],
  },
  {
    slug: 'band-rohani',
    label: 'Band Rohani',
    description: 'Lomba Band Rohani Pemuda GMIM · Seri A & Seri B',
    group: 'secondary',
    divisionLabel: 'Seri',
    divisionSummary: 'Seri A · B',
    tiers: [TIERS.A, TIERS.B],
  },
  {
    slug: 'teater-rohani',
    label: 'Teater Rohani',
    description: '1 tim/jemaat · Pementasan drama rohani (maks. 90 menit incl. pasang-bongkar)',
    group: 'secondary',
    divisionLabel: 'Seri',
    divisionSummary: 'Seri A · B',
    tiers: [TIERS.A, TIERS.B],
  },
  {
    slug: 'tarian-kreatif',
    label: 'Tarian Kreatif',
    description: '4–6 penari/tim (maks. 2 tim/jemaat) · Tarian kreatif rohani tangan kosong',
    group: 'secondary',
    divisionLabel: 'Seri',
    divisionSummary: 'Seri A · B',
    tiers: [TIERS.A, TIERS.B],
  },
  {
    slug: 'rebana',
    label: 'Rebana',
    description: '3–5 penari/tim · Rebana & Banners (lagu disediakan panitia)',
    group: 'secondary',
    divisionLabel: 'Kategori',
    tiers: [TIERS.Umum],
  },
  {
    slug: 'banners',
    label: 'Banners',
    description: '3–5 penari/tim · Tarian Banners (lagu disediakan panitia)',
    group: 'secondary',
    divisionLabel: 'Kategori',
    tiers: [TIERS.Umum],
  },
  {
    slug: 'youth-singer',
    label: 'Youth Singer',
    description: 'Bintang Vokalia Putra & Putri · Penyisihan a cappella (10 Besar) → Final',
    group: 'secondary',
    divisionLabel: 'Kategori',
    divisionSummary: '10 Besar Putra · 10 Besar Putri',
    tiers: [TIERS.Umum],
  },
] as const;

export type CategorySlug = CategoryMeta['slug'];

export const SERI_LIST = [TIERS.S, TIERS.A1, TIERS.A, TIERS.B] as const;

export const EDITIONS = [
  { year: 2026, status: 'active' as const, label: '2026' },
  { year: 2025, status: 'pending' as const, label: '2025' },
  { year: 2024, status: 'pending' as const, label: '2024' },
  { year: 2023, status: 'pending' as const, label: '2023' },
] as const;

export function getCategoryMeta(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getTierMetaForCategory(
  categorySlug: string,
  tierSlug: string
): TierOption | undefined {
  const cat = getCategoryMeta(categorySlug);
  return cat?.tiers.find((t) => t.slug === tierSlug);
}

export function getTierSlugFromCode(code: string): string {
  const match = Object.values(TIERS).find((t) => t.code === code);
  return match ? match.slug : 'seri-s';
}

export function getDefaultTierSlug(categorySlug: string): string {
  const cat = getCategoryMeta(categorySlug);
  return cat?.tiers[0]?.slug ?? 'seri-s';
}

export function resolveCategoryTierHref(
  year: number,
  targetCategorySlug: string,
  preferredTierSlug?: string
): string {
  const cat = getCategoryMeta(targetCategorySlug);
  const matchedTier =
    preferredTierSlug && cat?.tiers.some((t) => t.slug === preferredTierSlug)
      ? preferredTierSlug
      : getDefaultTierSlug(targetCategorySlug);
  return withBase(`/${year}/${targetCategorySlug}/${matchedTier}`);
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || path === '/') {
    return base ? `${base}/` : '/';
  }
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
