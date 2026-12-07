import type { CollectionEntry } from 'astro:content';

export type Medal = 'Gold' | 'Silver' | 'Bronze';

export interface JemaatRecord {
  id: string;
  name: string;
  wilayah: string;
}

export type EventData = CollectionEntry<'events'>['data'];
export type RawEventResult = EventData['results'][number];
export type StageSchedule = NonNullable<RawEventResult['stage']>;

export interface RankedResult {
  rank: number | null;
  nomor_urut: number | null;
  jemaat_id: string;
  jemaat_name: string;
  wilayah: string;
  pelatih?: string;
  score: number | null;
  status: 'active' | 'dna' | 'absent';
  medal: Medal | null;
  stage?: StageSchedule;
}

export interface StageOrderRow {
  nomor_urut: number;
  jemaat_id: string;
  jemaat_name: string;
  wilayah: string;
  stage: StageSchedule;
}

export interface EventStats {
  total_participants: number;
  highest_score: number | null;
  lowest_score: number | null;
  mean_score: number | null;
  gold_count: number;
  silver_count: number;
  bronze_count: number;
}

export interface ComputedEvent {
  event: EventData;
  results: RankedResult[];
  stageOrder: StageOrderRow[];
  stats: EventStats;
}

export function getMedal(score: number): Medal {
  if (score >= 80) return 'Gold';
  if (score >= 70) return 'Silver';
  return 'Bronze';
}

export function formatScore(score: number | null): string {
  if (score === null || Number.isNaN(score)) return '—';
  return score.toFixed(3);
}

export function buildJemaatMap(
  entries: CollectionEntry<'jemaat'>[]
): Map<string, JemaatRecord> {
  const map = new Map<string, JemaatRecord>();
  for (const entry of entries) {
    map.set(entry.data.id, entry.data);
  }
  return map;
}

export function computeEventStandings(
  event: EventData,
  jemaatMap: Map<string, JemaatRecord>
): ComputedEvent {
  const enriched = event.results.map((row) => {
    const congregation = jemaatMap.get(row.jemaat_id);
    if (!congregation) {
      throw new Error(
        `Unknown jemaat_id "${row.jemaat_id}" in ${event.edition}/${event.category}/Seri ${event.seri}`
      );
    }

    const isScoredActive = row.status === 'active' && row.score !== null;
    const medal = isScoredActive ? getMedal(row.score!) : null;

    return {
      ...row,
      jemaat_name: congregation.name,
      wilayah: congregation.wilayah,
      medal,
    };
  });

  // Sort active scored entries by score descending; place dna/absent at the bottom.
  const sorted = [...enriched].sort((a, b) => {
    const aActive = a.status === 'active' && a.score !== null;
    const bActive = b.status === 'active' && b.score !== null;

    if (aActive && !bActive) return -1;
    if (!aActive && bActive) return 1;
    if (!aActive && !bActive) {
      const aOrder = a.nomor_urut ?? Number.MAX_SAFE_INTEGER;
      const bOrder = b.nomor_urut ?? Number.MAX_SAFE_INTEGER;
      return aOrder - bOrder;
    }

    const scoreDiff = (b.score ?? 0) - (a.score ?? 0);
    if (scoreDiff !== 0) return scoreDiff;
    return (a.nomor_urut ?? Number.MAX_SAFE_INTEGER) - (b.nomor_urut ?? Number.MAX_SAFE_INTEGER);
  });

  let activeIndex = 0;
  let lastScore: number | null = null;
  let lastRank = 0;

  const rankedResults: RankedResult[] = sorted.map((row) => {
    if (row.status !== 'active' || row.score === null) {
      return {
        ...row,
        rank: null,
      };
    }

    activeIndex += 1;
    const rank = lastScore !== null && row.score === lastScore ? lastRank : activeIndex;
    lastScore = row.score;
    lastRank = rank;

    return {
      ...row,
      rank,
    };
  });

  const stageOrder: StageOrderRow[] = enriched
    .filter(
      (r): r is typeof r & { nomor_urut: number; stage: StageSchedule } =>
        r.nomor_urut !== null && Boolean(r.stage)
    )
    .sort((a, b) => a.nomor_urut - b.nomor_urut)
    .map((r) => ({
      nomor_urut: r.nomor_urut,
      jemaat_id: r.jemaat_id,
      jemaat_name: r.jemaat_name,
      wilayah: r.wilayah,
      stage: r.stage,
    }));

  const activeScores = rankedResults
    .filter((r): r is RankedResult & { score: number } => r.status === 'active' && r.score !== null)
    .map((r) => r.score);

  const total_participants = activeScores.length;
  const highest_score = total_participants > 0 ? Math.max(...activeScores) : null;
  const lowest_score = total_participants > 0 ? Math.min(...activeScores) : null;
  const mean_score =
    total_participants > 0
      ? Number(
          (
            activeScores.reduce((acc, val) => acc + val, 0) / total_participants
          ).toFixed(3)
        )
      : null;

  let gold_count = 0;
  let silver_count = 0;
  let bronze_count = 0;
  for (const row of rankedResults) {
    if (row.medal === 'Gold') gold_count += 1;
    else if (row.medal === 'Silver') silver_count += 1;
    else if (row.medal === 'Bronze') bronze_count += 1;
  }

  return {
    event,
    results: rankedResults,
    stageOrder,
    stats: {
      total_participants,
      highest_score,
      lowest_score,
      mean_score,
      gold_count,
      silver_count,
      bronze_count,
    },
  };
}
