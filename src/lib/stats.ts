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
  team?: string;
  round_reached?: string;
  group?: 'Putra' | 'Putri';
  peserta?: string;
  prelim_no?: number;
  prelim_score?: number;
  pelatih?: string;
  score: number | null;
  raw_score?: number | null;
  raw_rank: number | null;
  raw_medal: Medal | null;
  manual_rank?: number;
  ibadah_buka?: boolean | null;
  keterangan?: string | null;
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

export interface EnrichedParticipant {
  jemaat_id: string;
  jemaat_name: string;
  wilayah: string;
  teams: number;
}

export interface EnrichedRoundSlot {
  slot: number;
  team: string;
  jemaat_id: string;
  jemaat_name: string;
  wilayah: string;
  points: number;
}

export interface EnrichedFinalEntry {
  placement: 'Champion' | 'Runner Up 1' | 'Runner Up 2';
  team: string;
  jemaat_id: string;
  jemaat_name: string;
  wilayah: string;
  points: number;
}

export interface EnrichedRounds {
  perempat_final: EnrichedRoundSlot[];
  semi_final: EnrichedRoundSlot[];
  final: EnrichedFinalEntry[];
}

export interface EventStats {
  total_participants: number;
  total_teams: number | null;
  highest_score: number | null;
  lowest_score: number | null;
  mean_score: number | null;
  gold_count: number;
  silver_count: number;
  bronze_count: number;
}

export interface ComputedEvent {
  event: EventData;
  isBracket: boolean;
  isGrouped: boolean;
  isPartial: boolean;
  hasScoreBreakdown: boolean;
  rawMedalCounts: { gold: number; silver: number; bronze: number };
  scoreUnit?: string;
  results: RankedResult[];
  stageOrder: StageOrderRow[];
  participants: EnrichedParticipant[];
  rounds: EnrichedRounds | null;
  stats: EventStats;
}

export function isBracketEvent(event: EventData): boolean {
  if (event.format === 'table') return false;
  return event.format === 'bracket' || event.score_unit === 'pts' || event.category === 'ccpg';
}

export function getMedal(score: number): Medal {
  if (score >= 80) return 'Gold';
  if (score >= 70) return 'Silver';
  return 'Bronze';
}

export function formatScore(score: number | null, scoreUnit?: string): string {
  if (score === null || Number.isNaN(score)) return '—';
  if (scoreUnit === 'pts') {
    return `${Number.isInteger(score) ? score : score.toFixed(0)} pts`;
  }
  return score.toFixed(3);
}

export function getPlacementBadge(roundReached?: string): {
  label: string;
  tone: 'champion' | 'runner1' | 'runner2' | 'semifinal' | 'default';
} | null {
  if (!roundReached) return null;
  const lower = roundReached.toLowerCase();
  if (lower.includes('champion')) {
    return { label: 'Champion', tone: 'champion' };
  }
  if (lower.includes('runner up 1')) {
    return { label: 'Runner Up 1', tone: 'runner1' };
  }
  if (lower.includes('runner up 2')) {
    return { label: 'Runner Up 2', tone: 'runner2' };
  }
  if (lower.includes('9 besar') || lower.includes('semi final')) {
    return { label: '9 Besar', tone: 'semifinal' };
  }
  return { label: roundReached, tone: 'default' };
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

function resolveCongregation(
  jemaatId: string,
  jemaatMap: Map<string, JemaatRecord>,
  contextLabel: string
): JemaatRecord {
  const congregation = jemaatMap.get(jemaatId);
  if (!congregation) {
    throw new Error(`Unknown jemaat_id "${jemaatId}" in ${contextLabel}`);
  }
  return congregation;
}

export function computeEventStandings(
  event: EventData,
  jemaatMap: Map<string, JemaatRecord>
): ComputedEvent {
  const contextLabel = `${event.edition}/${event.category}/Seri ${event.seri}`;
  const bracketMode = isBracketEvent(event);
  const scoreUnit = event.score_unit ?? (bracketMode ? 'pts' : undefined);

  const enriched = event.results.map((row, idx) => {
    const congregation = resolveCongregation(row.jemaat_id, jemaatMap, contextLabel);
    const isScoredActive = row.status === 'active' && row.score !== null;
    const medal = !bracketMode && isScoredActive ? getMedal(row.score!) : null;
    const hasRawActive = row.status === 'active' && typeof row.raw_score === 'number';
    const raw_medal = !bracketMode && hasRawActive ? getMedal(row.raw_score!) : null;

    return {
      ...row,
      _idx: idx,
      jemaat_name: congregation.name,
      wilayah: congregation.wilayah,
      medal,
      raw_rank: null as number | null,
      raw_medal,
    };
  });

  // Precompute raw jury ranks (among active entries with raw_score)
  const rawScored = enriched
    .filter((r) => r.status === 'active' && typeof r.raw_score === 'number')
    .sort((a, b) => {
      const diff = (b.raw_score ?? 0) - (a.raw_score ?? 0);
      if (diff !== 0) return diff;
      const scoreDiff = (b.score ?? 0) - (a.score ?? 0);
      if (scoreDiff !== 0) return scoreDiff;
      return a._idx - b._idx;
    });

  let rawLastScore: number | null = null;
  let rawLastRank = 0;
  rawScored.forEach((row, idx) => {
    const rRank = rawLastScore !== null && row.raw_score === rawLastScore ? rawLastRank : idx + 1;
    rawLastScore = row.raw_score!;
    rawLastRank = rRank;
    row.raw_rank = rRank;
  });

  // Sort active scored entries by score descending; manual_rank entries next; unscored / dna / absent below.
  const sorted = [...enriched].sort((a, b) => {
    const aActive = a.status === 'active' && a.score !== null;
    const bActive = b.status === 'active' && b.score !== null;

    if (aActive && !bActive) return -1;
    if (!aActive && bActive) return 1;
    if (!aActive && !bActive) {
      const aManual = a.status === 'active' && typeof a.manual_rank === 'number' ? a.manual_rank : Number.MAX_SAFE_INTEGER;
      const bManual = b.status === 'active' && typeof b.manual_rank === 'number' ? b.manual_rank : Number.MAX_SAFE_INTEGER;
      if (aManual !== bManual) return aManual - bManual;
      if (bracketMode) return a._idx - b._idx;
      const aOrder = a.nomor_urut ?? Number.MAX_SAFE_INTEGER;
      const bOrder = b.nomor_urut ?? Number.MAX_SAFE_INTEGER;
      if (aOrder !== bOrder) return aOrder - bOrder;
      return a._idx - b._idx;
    }

    const scoreDiff = (b.score ?? 0) - (a.score ?? 0);
    if (scoreDiff !== 0) return scoreDiff;
    const aOrder = a.nomor_urut ?? Number.MAX_SAFE_INTEGER;
    const bOrder = b.nomor_urut ?? Number.MAX_SAFE_INTEGER;
    if (aOrder !== bOrder) return aOrder - bOrder;
    return a._idx - b._idx;
  });

  let activeIndex = 0;
  let lastScore: number | null = null;
  let lastRank = 0;
  // Grouped events (e.g. Youth Singer Putra / Putri) are ranked separately per group.
  const groupRankState = new Map<string, { index: number; lastScore: number | null; lastRank: number }>();
  const isGrouped = event.results.some((r) => Boolean(r.group));

  const rankedResults: RankedResult[] = sorted.map(({ _idx: _, ...row }) => {
    if (row.status !== 'active' || row.score === null) {
      return {
        ...row,
        rank: row.status === 'active' && typeof row.manual_rank === 'number' ? row.manual_rank : null,
      };
    }

    if (isGrouped) {
      const key = row.group ?? '_';
      const state = groupRankState.get(key) ?? { index: 0, lastScore: null, lastRank: 0 };
      state.index += 1;
      const rank = state.lastScore !== null && row.score === state.lastScore ? state.lastRank : state.index;
      state.lastScore = row.score;
      state.lastRank = rank;
      groupRankState.set(key, state);
      return { ...row, rank };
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

  const participants: EnrichedParticipant[] = (event.participants ?? [])
    .map((p) => {
      const congregation = resolveCongregation(p.jemaat_id, jemaatMap, contextLabel);
      return {
        jemaat_id: p.jemaat_id,
        jemaat_name: congregation.name,
        wilayah: congregation.wilayah,
        teams: p.teams,
      };
    })
    .sort((a, b) => a.jemaat_name.localeCompare(b.jemaat_name));

  const rounds: EnrichedRounds | null = event.rounds
    ? {
        perempat_final: (event.rounds.perempat_final ?? [])
          .map((item) => {
            const c = resolveCongregation(item.jemaat_id, jemaatMap, contextLabel);
            return {
              slot: item.slot,
              team: item.team,
              jemaat_id: item.jemaat_id,
              jemaat_name: c.name,
              wilayah: c.wilayah,
              points: item.points,
            };
          })
          .sort((a, b) => a.slot - b.slot),
        semi_final: (event.rounds.semi_final ?? [])
          .map((item) => {
            const c = resolveCongregation(item.jemaat_id, jemaatMap, contextLabel);
            return {
              slot: item.slot,
              team: item.team,
              jemaat_id: item.jemaat_id,
              jemaat_name: c.name,
              wilayah: c.wilayah,
              points: item.points,
            };
          })
          .sort((a, b) => a.slot - b.slot),
        final: (event.rounds.final ?? []).map((item) => {
          const c = resolveCongregation(item.jemaat_id, jemaatMap, contextLabel);
          return {
            placement: item.placement,
            team: item.team,
            jemaat_id: item.jemaat_id,
            jemaat_name: c.name,
            wilayah: c.wilayah,
            points: item.points,
          };
        }),
      }
    : null;

  const activeScores = rankedResults
    .filter((r): r is RankedResult & { score: number } => r.status === 'active' && r.score !== null)
    .map((r) => r.score);

  const hasRegisteredParticipants = participants.length > 0;
  const activeRowsCount = rankedResults.filter((r) => r.status === 'active').length;
  const total_participants = hasRegisteredParticipants
    ? participants.length
    : event.is_partial
      ? activeRowsCount
      : activeScores.length;
  const total_teams = hasRegisteredParticipants
    ? participants.reduce((acc, p) => acc + p.teams, 0)
    : null;

  const highest_score =
    !bracketMode && activeScores.length > 0 ? Math.max(...activeScores) : null;
  const lowest_score =
    !bracketMode && activeScores.length > 0 ? Math.min(...activeScores) : null;
  const mean_score =
    !bracketMode && activeScores.length > 0
      ? Number(
          (
            activeScores.reduce((acc, val) => acc + val, 0) / activeScores.length
          ).toFixed(3)
        )
      : null;

  let gold_count = 0;
  let silver_count = 0;
  let bronze_count = 0;
  const rawMedalCounts = { gold: 0, silver: 0, bronze: 0 };
  if (!bracketMode) {
    for (const row of rankedResults) {
      if (row.medal === 'Gold') gold_count += 1;
      else if (row.medal === 'Silver') silver_count += 1;
      else if (row.medal === 'Bronze') bronze_count += 1;
      if (row.raw_medal === 'Gold') rawMedalCounts.gold += 1;
      else if (row.raw_medal === 'Silver') rawMedalCounts.silver += 1;
      else if (row.raw_medal === 'Bronze') rawMedalCounts.bronze += 1;
    }
  }

  const hasScoreBreakdown =
    !bracketMode &&
    !isGrouped &&
    rankedResults.some((r) => r.status === 'active' && typeof r.raw_score === 'number');

  return {
    event,
    isBracket: bracketMode,
    isGrouped,
    isPartial: Boolean(event.is_partial),
    hasScoreBreakdown,
    rawMedalCounts,
    scoreUnit,
    results: rankedResults,
    stageOrder,
    participants,
    rounds,
    stats: {
      total_participants,
      total_teams,
      highest_score,
      lowest_score,
      mean_score,
      gold_count,
      silver_count,
      bronze_count,
    },
  };
}
