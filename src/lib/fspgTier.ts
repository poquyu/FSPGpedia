import type { CategorySlug } from './constants';
import {
  getAllJemaatProfiles,
  getEventActiveFieldSize,
  getLatestEditionYear,
  type JemaatAppearance,
  type JemaatProfile,
} from './jemaatStats';

export type FspgTierCode = 'S' | 'A' | 'B' | 'C' | 'Unranked';

export interface TierMetaInfo {
  code: FspgTierCode;
  label: string;
  descriptor: string;
  badgeClass: string;
  pillActiveClass: string;
}

export const TIER_META: Record<FspgTierCode, TierMetaInfo> = {
  S: {
    code: 'S',
    label: 'S',
    descriptor: 'Utama / Elite',
    badgeClass: 'border-amber-600/30 bg-amber-100/80 text-amber-950',
    pillActiveClass: 'border-[#1f1b16] bg-[#1f1b16] text-[#fdfbf7]',
  },
  A: {
    code: 'A',
    label: 'A',
    descriptor: 'Unggulan',
    badgeClass: 'border-blue-700/25 bg-blue-50 text-blue-950',
    pillActiveClass: 'border-[#1d4ed8] bg-[#1d4ed8] text-white',
  },
  B: {
    code: 'B',
    label: 'B',
    descriptor: 'Kompetitif',
    badgeClass: 'border-emerald-700/25 bg-emerald-50 text-emerald-950',
    pillActiveClass: 'border-emerald-800 bg-emerald-800 text-white',
  },
  C: {
    code: 'C',
    label: 'C',
    descriptor: 'Berkembang',
    badgeClass: 'border-[#1f1b16]/15 bg-[#efe9df] text-[#5e554a]',
    pillActiveClass: 'border-[#5e554a] bg-[#5e554a] text-[#fdfbf7]',
  },
  Unranked: {
    code: 'Unranked',
    label: 'Belum Terdata',
    descriptor: 'Belum ada nilai terhitung',
    badgeClass: 'border-[#1f1b16]/10 bg-[#f7f4ee] text-[#7b7266]',
    pillActiveClass: 'border-[#7b7266] bg-[#7b7266] text-[#fdfbf7]',
  },
};

export interface AppearanceScoreBreakdown {
  /** Stable key matching the index inside profile.appearances */
  appearanceIndex: number;
  basePoints: number;
  seriMultiplier: number;
  fieldGuardMultiplier: number;
  recencyWeight: number;
  rawPoints: number;
  activePoints: number;
  counted: boolean;
  excludeReason?: 'unscored' | 'duplicate-event' | 'non-top10-cap';
}

export interface JemaatTierRating {
  id: string;
  name: string;
  wilayah: string;
  kabupatenKota: string | null;
  tier: FspgTierCode;
  tierLabel: string;
  tierDescriptor: string;
  sinodeRank: number | null;
  totalScoredJemaat: number;
  activePoints: number;
  allTimePoints: number;
  podiums: JemaatProfile['podiums'];
  medals: JemaatProfile['medals'];
  totalAppearances: number;
  editionsParticipated: number[];
  /** Breakdown aligned 1:1 with profile.appearances */
  appearanceScores: AppearanceScoreBreakdown[];
}

export interface TierSummary {
  latestYear: number;
  totalCongregations: number;
  totalScored: number;
  unrankedCount: number;
  tierCounts: Record<FspgTierCode, number>;
  leaderboard: JemaatTierRating[];
  byId: Map<string, JemaatTierRating>;
}

/**
 * 4-tier category base-point hierarchy (Option 3):
 * 1. Big Choir: 2.0x (Juara 1 base = 200)
 * 2. Small / Equal / Male Choir: 1.5x (Juara 1 base = 150)
 * 3. Vocal Group: 1.25x (Juara 1 base = 125)
 * 4. Rest (Band, Teater, Tarian, Rebana, Banners, Kolintang, Masamper, CCPG, Youth Singer): 0.75x (Juara 1 base = 75)
 */
export function getCategoryBaseFactor(category: CategorySlug): number {
  if (category === 'big-choir') return 2.0;
  if (category === 'small-choir' || category === 'equal-choir' || category === 'male-choir') {
    return 1.5;
  }
  if (category === 'vocal-group') return 1.25;
  return 0.75;
}

export function getSeriMultiplier(category: CategorySlug, seri: string): number {
  if (category === 'ccpg') {
    if (seri === 'A') return 1.0;
    if (seri === 'B') return 0.75;
    return 1.0; // 2022 Umum single-division CCPG
  }
  if (category === 'youth-singer') {
    return 0.75;
  }
  if (seri === 'S') return 2.5;
  if (seri === 'A1') return 2.0;
  if (seri === 'A') return 1.5;
  if (seri === 'Umum') return 1.25;
  if (seri === 'B') return 1.0;
  return 1.0;
}

export function getRecencyWeight(editionYear: number, latestYear: number): number {
  const age = latestYear - editionYear;
  if (age <= 0) return 1.0;
  if (age === 1) return 0.75;
  if (age === 2) return 0.5;
  return 0.25;
}

function roundPoints(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatPoints(value: number): string {
  if (!Number.isFinite(value) || value === 0) return '0';
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(/\.0$/, '');
}

interface RawScoredAppearance {
  index: number;
  appearance: JemaatAppearance;
  divisionKey: string;
  basePoints: number;
  seriMultiplier: number;
  fieldGuardMultiplier: number;
  recencyWeight: number;
  rawPoints: number;
  isTopTenQualified: boolean;
  isEligible: boolean;
}

function evaluateAppearance(
  app: JemaatAppearance,
  index: number,
  latestYear: number
): RawScoredAppearance {
  const divisionKey = `${app.edition}:${app.category}:${app.seri}:${app.group ?? '_'}`;
  const categoryBaseFactor = getCategoryBaseFactor(app.category);
  const seriMultiplier = getSeriMultiplier(app.category, app.seri);
  const recencyWeight = getRecencyWeight(app.edition, latestYear);

  // Rule 4: absent, dna, partial/unverified editions (no official KPPS recap), or unscored rundowns earn 0 points.
  // Verified registered-only CCPG participants earn participation base points.
  if (app.status !== 'active' || app.isPartial) {
    return {
      index,
      appearance: app,
      divisionKey,
      basePoints: 0,
      seriMultiplier,
      fieldGuardMultiplier: 1.0,
      recencyWeight,
      rawPoints: 0,
      isTopTenQualified: false,
      isEligible: false,
    };
  }

  // Bracket semifinalists / 9 Besar (e.g. CCPG) who have a recorded placement without a final score
  if (
    app.isBracket &&
    app.score === null &&
    app.rank === null &&
    !app.isRegisteredOnly &&
    Boolean(app.placementLabel || app.roundReached)
  ) {
    const basePoints = roundPoints(25 * categoryBaseFactor);
    return {
      index,
      appearance: app,
      divisionKey,
      basePoints,
      seriMultiplier,
      fieldGuardMultiplier: 1.0,
      recencyWeight,
      rawPoints: roundPoints(basePoints * seriMultiplier),
      isTopTenQualified: true,
      isEligible: true,
    };
  }

  if (app.score === null && app.rank === null && !app.isRegisteredOnly) {
    return {
      index,
      appearance: app,
      divisionKey,
      basePoints: 0,
      seriMultiplier,
      fieldGuardMultiplier: 1.0,
      recencyWeight,
      rawPoints: 0,
      isTopTenQualified: false,
      isEligible: false,
    };
  }

  if (app.isRegisteredOnly) {
    const basePoints = roundPoints(5 * categoryBaseFactor);
    return {
      index,
      appearance: app,
      divisionKey,
      basePoints,
      seriMultiplier,
      fieldGuardMultiplier: 1.0,
      recencyWeight,
      rawPoints: roundPoints(basePoints * seriMultiplier),
      isTopTenQualified: false,
      isEligible: true,
    };
  }

  const activeFieldSize = getEventActiveFieldSize(
    app.edition,
    app.category,
    app.seri,
    app.group
  );

  // Rule 2a: Tiny-field guard (<6 active entrants in non-bracket events) -> 0.75x
  const fieldGuardMultiplier =
    !app.isBracket && activeFieldSize > 0 && activeFieldSize < 6 ? 0.75 : 1.0;

  // Rule 2b: Rank 4-10 requires top 50% of active field (bracket & Youth Singer finalist-only tables exempt)
  const isFinalistOnlyEvent = app.category === 'youth-singer';
  const topHalfCutoff = Math.ceil(activeFieldSize / 2);
  const inTopHalf =
    app.isBracket ||
    isFinalistOnlyEvent ||
    activeFieldSize === 0 ||
    (app.rank !== null && app.rank <= topHalfCutoff);

  let standardBase = 5;
  let isTopTenQualified = false;

  if (app.rank === 1) {
    standardBase = 100;
    isTopTenQualified = true;
  } else if (app.rank === 2) {
    standardBase = 75;
    isTopTenQualified = true;
  } else if (app.rank === 3) {
    standardBase = 60;
    isTopTenQualified = true;
  } else if (app.rank !== null && app.rank <= 5 && inTopHalf) {
    standardBase = 40;
    isTopTenQualified = true;
  } else if (app.rank !== null && app.rank <= 10 && inTopHalf) {
    standardBase = 25;
    isTopTenQualified = true;
  } else if (app.medal === 'Gold') {
    standardBase = 15;
  } else {
    standardBase = 5;
  }

  const basePoints = roundPoints(standardBase * categoryBaseFactor);
  const rawPoints = roundPoints(basePoints * seriMultiplier * fieldGuardMultiplier);

  return {
    index,
    appearance: app,
    divisionKey,
    basePoints,
    seriMultiplier,
    fieldGuardMultiplier,
    recencyWeight,
    rawPoints,
    isTopTenQualified,
    isEligible: true,
  };
}

let cachedTierSummary: TierSummary | null = null;

function buildTierSummary(): TierSummary {
  const profiles = getAllJemaatProfiles();
  const latestYear = getLatestEditionYear();

  const preliminaryRatings: Array<{
    profile: JemaatProfile;
    activePoints: number;
    allTimePoints: number;
    appearanceScores: AppearanceScoreBreakdown[];
  }> = [];

  for (const profile of profiles) {
    const evaluated = profile.appearances.map((app, idx) =>
      evaluateAppearance(app, idx, latestYear)
    );

    // Rule 3: Best single team per congregation per (edition, category, seri, group)
    const bestByDivision = new Map<string, RawScoredAppearance>();
    for (const item of evaluated) {
      if (!item.isEligible) continue;
      const existing = bestByDivision.get(item.divisionKey);
      if (
        !existing ||
        item.rawPoints > existing.rawPoints ||
        (item.rawPoints === existing.rawPoints &&
          (item.appearance.rank ?? 999) < (existing.appearance.rank ?? 999))
      ) {
        bestByDivision.set(item.divisionKey, item);
      }
    }

    const winningIndices = new Set<number>(
      Array.from(bestByDivision.values()).map((x) => x.index)
    );

    // Rule 5: Anti-spam participation cap — keep all Top-10 qualified entries + top 3 non-Top-10 per year
    const byYear = new Map<number, RawScoredAppearance[]>();
    for (const item of bestByDivision.values()) {
      const list = byYear.get(item.appearance.edition) ?? [];
      list.push(item);
      byYear.set(item.appearance.edition, list);
    }

    const countedIndices = new Set<number>();
    for (const yearList of byYear.values()) {
      const topTen = yearList.filter((x) => x.isTopTenQualified);
      const nonTopTen = yearList
        .filter((x) => !x.isTopTenQualified)
        .sort((a, b) => b.rawPoints - a.rawPoints || a.index - b.index);

      for (const item of topTen) countedIndices.add(item.index);
      for (const item of nonTopTen.slice(0, 3)) countedIndices.add(item.index);
    }

    let activeSum = 0;
    let allTimeSum = 0;

    const appearanceScores: AppearanceScoreBreakdown[] = evaluated.map((item) => {
      if (!item.isEligible) {
        return {
          appearanceIndex: item.index,
          basePoints: 0,
          seriMultiplier: item.seriMultiplier,
          fieldGuardMultiplier: item.fieldGuardMultiplier,
          recencyWeight: item.recencyWeight,
          rawPoints: 0,
          activePoints: 0,
          counted: false,
          excludeReason: 'unscored',
        };
      }

      if (!winningIndices.has(item.index)) {
        return {
          appearanceIndex: item.index,
          basePoints: item.basePoints,
          seriMultiplier: item.seriMultiplier,
          fieldGuardMultiplier: item.fieldGuardMultiplier,
          recencyWeight: item.recencyWeight,
          rawPoints: item.rawPoints,
          activePoints: roundPoints(item.rawPoints * item.recencyWeight),
          counted: false,
          excludeReason: 'duplicate-event',
        };
      }

      if (!countedIndices.has(item.index)) {
        return {
          appearanceIndex: item.index,
          basePoints: item.basePoints,
          seriMultiplier: item.seriMultiplier,
          fieldGuardMultiplier: item.fieldGuardMultiplier,
          recencyWeight: item.recencyWeight,
          rawPoints: item.rawPoints,
          activePoints: roundPoints(item.rawPoints * item.recencyWeight),
          counted: false,
          excludeReason: 'non-top10-cap',
        };
      }

      const activePts = roundPoints(item.rawPoints * item.recencyWeight);
      allTimeSum += item.rawPoints;
      activeSum += activePts;

      return {
        appearanceIndex: item.index,
        basePoints: item.basePoints,
        seriMultiplier: item.seriMultiplier,
        fieldGuardMultiplier: item.fieldGuardMultiplier,
        recencyWeight: item.recencyWeight,
        rawPoints: item.rawPoints,
        activePoints: activePts,
        counted: true,
      };
    });

    preliminaryRatings.push({
      profile,
      activePoints: roundPoints(activeSum),
      allTimePoints: roundPoints(allTimeSum),
      appearanceScores,
    });
  }

  // Deterministic ranking among scored congregations (activePoints > 0)
  const scored = preliminaryRatings
    .filter((r) => r.activePoints > 0)
    .sort(
      (a, b) =>
        b.activePoints - a.activePoints ||
        b.allTimePoints - a.allTimePoints ||
        b.profile.podiums.juara1 - a.profile.podiums.juara1 ||
        a.profile.name.localeCompare(b.profile.name, 'id')
    );

  const unranked = preliminaryRatings
    .filter((r) => r.activePoints <= 0)
    .sort((a, b) => a.profile.name.localeCompare(b.profile.name, 'id'));

  const totalScored = scored.length;
  const tierCounts: Record<FspgTierCode, number> = {
    S: 0,
    A: 0,
    B: 0,
    C: 0,
    Unranked: unranked.length,
  };

  const byId = new Map<string, JemaatTierRating>();
  const leaderboard: JemaatTierRating[] = [];

  scored.forEach((item, idx) => {
    const rank = idx + 1;
    const pct = totalScored > 0 ? rank / totalScored : 1;

    let tier: FspgTierCode = 'C';
    if (pct <= 0.03 && item.activePoints >= 250) {
      tier = 'S';
    } else if (pct <= 0.15 && item.activePoints >= 120) {
      tier = 'A';
    } else if (pct <= 0.45 && item.activePoints >= 40) {
      tier = 'B';
    }

    tierCounts[tier] += 1;
    const meta = TIER_META[tier];

    const rating: JemaatTierRating = {
      id: item.profile.id,
      name: item.profile.name,
      wilayah: item.profile.wilayah,
      kabupatenKota: item.profile.kabupatenKota,
      tier,
      tierLabel: meta.label,
      tierDescriptor: meta.descriptor,
      sinodeRank: rank,
      totalScoredJemaat: totalScored,
      activePoints: item.activePoints,
      allTimePoints: item.allTimePoints,
      podiums: item.profile.podiums,
      medals: item.profile.medals,
      totalAppearances: item.profile.totalAppearances,
      editionsParticipated: item.profile.editionsParticipated,
      appearanceScores: item.appearanceScores,
    };

    leaderboard.push(rating);
    byId.set(rating.id, rating);
  });

  for (const item of unranked) {
    const meta = TIER_META.Unranked;
    const rating: JemaatTierRating = {
      id: item.profile.id,
      name: item.profile.name,
      wilayah: item.profile.wilayah,
      kabupatenKota: item.profile.kabupatenKota,
      tier: 'Unranked',
      tierLabel: meta.label,
      tierDescriptor: meta.descriptor,
      sinodeRank: null,
      totalScoredJemaat: totalScored,
      activePoints: 0,
      allTimePoints: 0,
      podiums: item.profile.podiums,
      medals: item.profile.medals,
      totalAppearances: item.profile.totalAppearances,
      editionsParticipated: item.profile.editionsParticipated,
      appearanceScores: item.appearanceScores,
    };
    byId.set(rating.id, rating);
  }

  return {
    latestYear,
    totalCongregations: profiles.length,
    totalScored,
    unrankedCount: unranked.length,
    tierCounts,
    leaderboard,
    byId,
  };
}

export function getFspgTierSummary(): TierSummary {
  if (!cachedTierSummary) {
    cachedTierSummary = buildTierSummary();
  }
  return cachedTierSummary;
}

export function getJemaatTierRating(slug: string): JemaatTierRating | undefined {
  return getFspgTierSummary().byId.get(slug);
}
