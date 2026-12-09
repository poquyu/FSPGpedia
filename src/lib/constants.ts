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
    | 'male-choir'
    | 'ccpg'
    | 'band-rohani'
    | 'teater-rohani'
    | 'tarian-kreatif'
    | 'rebana'
    | 'banners'
    | 'youth-singer'
    | 'kolintang'
    | 'masamper';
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
    divisionSummary: 'Seri S · A1 · A · B',
    tiers: [TIERS.S, TIERS.A1, TIERS.A, TIERS.B],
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
    slug: 'male-choir',
    label: 'Male Choir',
    description: 'Paduan suara putra Pemuda GMIM (TTBB)',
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
  {
    slug: 'kolintang',
    label: 'Kolintang',
    description: 'Lomba Musik Kolintang Pemuda GMIM',
    group: 'secondary',
    divisionLabel: 'Kategori',
    tiers: [TIERS.Umum],
  },
  {
    slug: 'masamper',
    label: 'Masamper',
    description: 'Lomba Masamper Pemuda GMIM',
    group: 'secondary',
    divisionLabel: 'Kategori',
    tiers: [TIERS.Umum],
  },
] as const;

export type CategorySlug = CategoryMeta['slug'];

export const SERI_LIST = [TIERS.S, TIERS.A1, TIERS.A, TIERS.B] as const;

export const EDITIONS = [
  { year: 2026, status: 'active' as const, label: '2026', featured: true },
  { year: 2025, status: 'active' as const, label: '2025', featured: true },
  { year: 2024, status: 'active' as const, label: '2024', featured: true },
  { year: 2023, status: 'active' as const, label: '2023', featured: true },
  { year: 2022, status: 'active' as const, label: '2022', featured: true },
  { year: 2021, status: 'partial' as const, label: '2021', featured: false },
  { year: 2019, status: 'active' as const, label: '2019', featured: false },
] as const;

export const FEATURED_EDITIONS = EDITIONS.filter((e) => e.featured);
export const OTHER_EDITIONS = EDITIONS.filter((e) => !e.featured);

export function getCategoryMeta(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

/**
 * Returns the division tiers applicable for a category in a specific edition year.
 * FSPG 2021 (Special Edition) had no Seri divisions (Umum only across all categories).
 * FSPG 2019 used Seri A & B for Big Choir/Small Choir, Seri A1/A/B for Vocal Group, and Umum for others.
 * CCPG was a single division (Umum) in 2022 before splitting into Seri A & B in 2023.
 */
export function getTiersForYear(
  categorySlug: string,
  year: number
): readonly TierOption[] {
  if (year === 2021) {
    return [TIERS.Umum];
  }
  if (year === 2019) {
    if (categorySlug === 'small-choir' || categorySlug === 'big-choir') {
      return [TIERS.A, TIERS.B];
    }
    if (categorySlug === 'vocal-group') {
      return [TIERS.A1, TIERS.A, TIERS.B];
    }
    return [TIERS.Umum];
  }
  if (categorySlug === 'ccpg' && year === 2022) {
    return [TIERS.Umum];
  }
  return getCategoryMeta(categorySlug)?.tiers ?? [];
}

export function getTierMetaForCategory(
  categorySlug: string,
  tierSlug: string,
  year?: number
): TierOption | undefined {
  const tiers =
    year !== undefined
      ? getTiersForYear(categorySlug, year)
      : (getCategoryMeta(categorySlug)?.tiers ?? []);
  return tiers.find((t) => t.slug === tierSlug);
}

export function getTierSlugFromCode(code: string): string {
  const match = Object.values(TIERS).find((t) => t.code === code);
  return match ? match.slug : 'seri-s';
}

export function getDefaultTierSlug(categorySlug: string, year?: number): string {
  const tiers =
    year !== undefined
      ? getTiersForYear(categorySlug, year)
      : (getCategoryMeta(categorySlug)?.tiers ?? []);
  return tiers[0]?.slug ?? 'seri-s';
}

export function resolveCategoryTierHref(
  year: number,
  targetCategorySlug: string,
  preferredTierSlug?: string
): string {
  const tiers = getTiersForYear(targetCategorySlug, year);
  const matchedTier =
    preferredTierSlug && tiers.some((t) => t.slug === preferredTierSlug)
      ? preferredTierSlug
      : getDefaultTierSlug(targetCategorySlug, year);
  return withBase(`/${year}/${targetCategorySlug}/${matchedTier}`);
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || path === '/') {
    return base ? `${base}/` : '/';
  }
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
