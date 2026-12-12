import { parse as parseYaml } from 'yaml';
import jemaatRaw from '../data/jemaat.yaml?raw';
import {
  CATEGORIES,
  getCategoryMeta,
  getTierSlugFromCode,
  getTiersForYear,
  withBase,
  type CategorySlug,
} from './constants';
import {
  computeEventStandings,
  getPlacementBadge,
  type EventData,
  type JemaatRecord,
  type Medal,
} from './stats';

export type IndonesianPredicate = 'Emas' | 'Perak' | 'Perunggu';

export interface HighestScoreRecord {
  score: number;
  year: number;
  category: CategorySlug;
  categoryLabel: string;
  seri: string;
  seriLabel: string;
  eventUrl: string;
}

export interface LatestSeriStatus {
  category: CategorySlug;
  categoryLabel: string;
  seri: string;
  seriLabel: string;
  year: number;
  isChoir: boolean;
  eventUrl: string;
}

export interface JemaatAppearance {
  edition: number;
  category: CategorySlug;
  categoryLabel: string;
  seri: string;
  seriSlug: string;
  seriLabel: string;
  isSingleDivision: boolean;
  isBracket: boolean;
  scoreUnit?: string;
  rank: number | null;
  score: number | null;
  rawScore?: number | null;
  medal: Medal | null;
  predicate: IndonesianPredicate | null;
  roundReached?: string;
  placementLabel?: string | null;
  group?: 'Putra' | 'Putri';
  team?: string;
  peserta?: string;
  pelatih?: string;
  venueJemaat: string;
  venueWilayah: string;
  dates: string;
  session?: string;
  status: 'active' | 'dna' | 'absent';
  isRegisteredOnly?: boolean;
  isPartial?: boolean;
  teamsCount?: number;
  eventUrl: string;
}

export interface JemaatProfile {
  id: string;
  name: string;
  wilayah: string;
  kabupatenKota: string | null;
  totalAppearances: number;
  editionsParticipated: number[];
  podiums: {
    juara1: number;
    juara2: number;
    juara3: number;
    total: number;
  };
  medals: {
    gold: number;
    silver: number;
    bronze: number;
    total: number;
  };
  highestScore: HighestScoreRecord | null;
  latestSeriByCategory: LatestSeriStatus[];
  appearances: JemaatAppearance[];
}

export const PLACEHOLDER_JEMAAT_IDS = new Set<string>(['unknown-jemaat']);

export function isLinkableJemaat(jemaatId?: string | null): boolean {
  return Boolean(jemaatId && !PLACEHOLDER_JEMAAT_IDS.has(jemaatId));
}

export function getJemaatHref(jemaatId: string): string {
  return withBase(`/jemaat/${jemaatId}`);
}

export function medalToIndonesian(medal: Medal | null): IndonesianPredicate | null {
  if (medal === 'Gold') return 'Emas';
  if (medal === 'Silver') return 'Perak';
  if (medal === 'Bronze') return 'Perunggu';
  return null;
}

const CHOIR_CATEGORY_SLUGS = new Set<CategorySlug>([
  'small-choir',
  'big-choir',
  'vocal-group',
]);

const CATEGORY_ORDER = new Map<string, number>(
  CATEGORIES.map((c, index) => [c.slug, index])
);

const WILAYAH_KABUPATEN_EXACT: Record<string, string> = {
  // Kota Tomohon
  Kakaskasen: 'Kota Tomohon',
  'Lokon Empung': 'Kota Tomohon',

  // Kota Manado
  'Mapanget I': 'Kota Manado',
  'Mapanget II': 'Kota Manado',
  'Mapanget III': 'Kota Manado',

  // Kabupaten Minahasa
  'Mapanget IV': 'Kabupaten Minahasa',
  Kembes: 'Kabupaten Minahasa',
  'Mandolang I': 'Kabupaten Minahasa',
  'Mandolang II': 'Kabupaten Minahasa',
  Pineleng: 'Kabupaten Minahasa',
  Sea: 'Kabupaten Minahasa',
  Warembungan: 'Kabupaten Minahasa',
  'Tanawangko I': 'Kabupaten Minahasa',
  'Tanawangko II': 'Kabupaten Minahasa',
  Sonder: 'Kabupaten Minahasa',
  'Sonder I': 'Kabupaten Minahasa',
  Kawangkoan: 'Kabupaten Minahasa',
  'Kawangkoan II': 'Kabupaten Minahasa',
  'Tumompaso I': 'Kabupaten Minahasa',
  'Tumompaso II': 'Kabupaten Minahasa',
  Remboken: 'Kabupaten Minahasa',
  'Romboken I': 'Kabupaten Minahasa',
  'Kakas I': 'Kabupaten Minahasa',
  'Kakas II': 'Kabupaten Minahasa',
  Pinasiowan: 'Kabupaten Minahasa',
  'Lembean Kombi': 'Kabupaten Minahasa',
  'Lembean Kora-Kora': 'Kabupaten Minahasa',
  'Lembean Korakora': 'Kabupaten Minahasa',
  Tandengan: 'Kabupaten Minahasa',

  // Kabupaten Minahasa Utara
  Dimalak: 'Kabupaten Minahasa Utara',
  Kema: 'Kabupaten Minahasa Utara',
  Minawerot: 'Kabupaten Minahasa Utara',
  'Minawerot I': 'Kabupaten Minahasa Utara',
  Serei: 'Kabupaten Minahasa Utara',
  Talawaan: 'Kabupaten Minahasa Utara',
  Tatelu: 'Kabupaten Minahasa Utara',
  'Tatelu I': 'Kabupaten Minahasa Utara',

  // Kabupaten Minahasa Selatan
  Kumelembuai: 'Kabupaten Minahasa Selatan',
  Modoinding: 'Kabupaten Minahasa Selatan',
  Pinaesaan: 'Kabupaten Minahasa Selatan',
  Semenanjung: 'Kabupaten Minahasa Selatan',
  Sinonsayang: 'Kabupaten Minahasa Selatan',
  'Tatapaan Indah': 'Kabupaten Minahasa Selatan',
  Tenga: 'Kabupaten Minahasa Selatan',
  'Tenga I': 'Kabupaten Minahasa Selatan',
  'Tompaso Baru I': 'Kabupaten Minahasa Selatan',
  Tumpaan: 'Kabupaten Minahasa Selatan',

  // Kabupaten Minahasa Tenggara
  Belang: 'Kabupaten Minahasa Tenggara',
  Pasan: 'Kabupaten Minahasa Tenggara',
  Pusomaen: 'Kabupaten Minahasa Tenggara',
  Ratahan: 'Kabupaten Minahasa Tenggara',
  'Ratahan Timur': 'Kabupaten Minahasa Tenggara',

  // Wilayah Pelayanan Luar Sulawesi Utara
  Jabodetabek: 'DKI Jakarta & Sekitarnya',
};

export function getKabupatenKota(wilayah: string): string | null {
  const clean = wilayah.trim();
  if (!clean || clean === '—') return null;
  if (WILAYAH_KABUPATEN_EXACT[clean]) return WILAYAH_KABUPATEN_EXACT[clean];

  if (clean.startsWith('Manado')) return 'Kota Manado';
  if (clean.startsWith('Tomohon')) return 'Kota Tomohon';
  if (clean.startsWith('Bitung')) return 'Kota Bitung';
  if (
    clean.startsWith('Tondano') ||
    clean.startsWith('Langowan') ||
    clean.startsWith('Kawangkoan') ||
    clean.startsWith('Kakas') ||
    clean.startsWith('Sonder') ||
    clean.startsWith('Mandolang') ||
    clean.startsWith('Tanawangko') ||
    clean.startsWith('Lembean') ||
    clean.startsWith('Tumompaso') ||
    clean.startsWith('Remboken') ||
    clean.startsWith('Romboken')
  ) {
    return 'Kabupaten Minahasa';
  }
  if (
    clean.startsWith('Airmadidi') ||
    clean.startsWith('Kalawat') ||
    clean.startsWith('Likupang') ||
    clean.startsWith('Wori') ||
    clean.startsWith('Tatelu') ||
    clean.startsWith('Minawerot')
  ) {
    return 'Kabupaten Minahasa Utara';
  }
  if (
    clean.startsWith('Amurang') ||
    clean.startsWith('Motoling') ||
    clean.startsWith('Tareran') ||
    clean.startsWith('Tenga') ||
    clean.startsWith('Tompaso Baru')
  ) {
    return 'Kabupaten Minahasa Selatan';
  }
  if (clean.startsWith('Tombatu') || clean.startsWith('Ratahan')) {
    return 'Kabupaten Minahasa Tenggara';
  }

  return null;
}

const eventRawModules = import.meta.glob<string>('/src/data/events/**/*.yaml', {
  eager: true,
  query: '?raw',
  import: 'default',
});

function findClosestSlug(target: string, candidates: string[]): string | null {
  const cleanTarget = target.toLowerCase();
  let best: string | null = null;
  let bestScore = Infinity;

  for (const candidate of candidates) {
    const a = cleanTarget;
    const b = candidate.toLowerCase();
    if (Math.abs(a.length - b.length) > 8) continue;

    // Lightweight Levenshtein distance for clear typo suggestions
    const prev = new Array<number>(b.length + 1);
    const curr = new Array<number>(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;

    for (let i = 1; i <= a.length; i++) {
      curr[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
    }

    if (prev[b.length] < bestScore) {
      bestScore = prev[b.length];
      best = candidate;
    }
  }

  return bestScore <= 6 ? best : null;
}

interface RawEventWithExtras extends EventData {
  special_awards?: Array<{
    award?: string;
    jemaat_id?: string;
    winner?: string;
  }>;
}

interface AggregationCache {
  profiles: JemaatProfile[];
  profileById: Map<string, JemaatProfile>;
  totalEventsScanned: number;
  totalOfficialEvents: number;
  earliestOfficialEdition: number;
  latestEdition: number;
  fieldSizeByKey: Map<string, number>;
}

let cachedAggregation: AggregationCache | null = null;

function buildAggregation(): AggregationCache {
  const rawJemaat = parseYaml(jemaatRaw);
  if (!Array.isArray(rawJemaat)) {
    throw new Error('[jemaatStats] Expected an array in src/data/jemaat.yaml');
  }

  const jemaatMap = new Map<string, JemaatRecord>();
  const duplicateIds: string[] = [];

  for (let idx = 0; idx < rawJemaat.length; idx++) {
    const item = rawJemaat[idx] as Partial<JemaatRecord>;
    if (!item || typeof item.id !== 'string' || !item.id.trim()) {
      throw new Error(`[jemaatStats] Entry #${idx + 1} in src/data/jemaat.yaml is missing a valid "id".`);
    }
    if (typeof item.name !== 'string' || !item.name.trim()) {
      throw new Error(`[jemaatStats] Entry "${item.id}" in src/data/jemaat.yaml is missing a valid "name".`);
    }
    if (typeof item.wilayah !== 'string' || !item.wilayah.trim()) {
      throw new Error(`[jemaatStats] Entry "${item.id}" in src/data/jemaat.yaml is missing a valid "wilayah".`);
    }
    if (jemaatMap.has(item.id)) {
      duplicateIds.push(item.id);
      continue;
    }
    jemaatMap.set(item.id, {
      id: item.id,
      name: item.name,
      wilayah: item.wilayah,
    });
  }

  if (duplicateIds.length > 0) {
    throw new Error(
      `[jemaatStats] Duplicate congregation ID(s) found in src/data/jemaat.yaml: ${duplicateIds.join(', ')}`
    );
  }

  const canonicalIds = Array.from(jemaatMap.keys());
  const eventEntries = Object.entries(eventRawModules).sort(([a], [b]) => a.localeCompare(b));
  const validationErrors: string[] = [];

  const parsedEvents: Array<{ relPath: string; data: RawEventWithExtras }> = [];

  function validateJemaatRef(
    jemaatId: unknown,
    relPath: string,
    section: string,
    contextHint?: string
  ) {
    if (typeof jemaatId !== 'string' || !jemaatId.trim()) {
      validationErrors.push(
        `${relPath} [${section}${contextHint ? ` · ${contextHint}` : ''}]: missing or empty jemaat_id`
      );
      return;
    }
    if (!jemaatMap.has(jemaatId)) {
      const suggestion = findClosestSlug(jemaatId, canonicalIds);
      validationErrors.push(
        `${relPath} [${section}${contextHint ? ` · ${contextHint}` : ''}]: unmatched jemaat_id "${jemaatId}"` +
          (suggestion ? ` (did you mean "${suggestion}"?)` : ' (not found in src/data/jemaat.yaml)')
      );
    }
  }

  for (const [modulePath, rawContent] of eventEntries) {
    const relPath = modulePath.replace(/^\/+/, '');
    const data = parseYaml(rawContent) as RawEventWithExtras;

    if (!data || typeof data !== 'object') {
      validationErrors.push(`${relPath}: invalid YAML object`);
      continue;
    }

    (data.results ?? []).forEach((row, i) => {
      const hint = row.peserta || row.team || `row #${i + 1}`;
      validateJemaatRef(row.jemaat_id, relPath, 'results', hint);
    });

    (data.participants ?? []).forEach((p, i) => {
      validateJemaatRef(p.jemaat_id, relPath, 'participants', `entry #${i + 1}`);
    });

    (data.preliminary ?? []).forEach((pr, i) => {
      const hint = pr.team || `no ${pr.no ?? i + 1}`;
      validateJemaatRef(pr.jemaat_id, relPath, 'preliminary', hint);
    });

    if (data.rounds) {
      for (const roundKey of ['perempat_final', 'semi_final', 'final'] as const) {
        (data.rounds[roundKey] ?? []).forEach((slot, i) => {
          validateJemaatRef(slot.jemaat_id, relPath, `rounds.${roundKey}`, slot.team || `slot #${i + 1}`);
        });
      }
    }

    (data.special_awards ?? []).forEach((award, i) => {
      if (award?.jemaat_id !== undefined) {
        validateJemaatRef(
          award.jemaat_id,
          relPath,
          'special_awards',
          award.award || `award #${i + 1}`
        );
      }
    });

    parsedEvents.push({ relPath, data });
  }

  if (validationErrors.length > 0) {
    throw new Error(
      `[jemaatStats] Strict congregation validation failed (${validationErrors.length} error${validationErrors.length === 1 ? '' : 's'}):\n` +
        validationErrors.map((e) => `  - ${e}`).join('\n')
    );
  }

  // Initialize accumulator per canonical congregation
  const accMap = new Map<
    string,
    {
      record: JemaatRecord;
      appearances: JemaatAppearance[];
      editionsSet: Set<number>;
      juara1: number;
      juara2: number;
      juara3: number;
      gold: number;
      silver: number;
      bronze: number;
      highestScore: HighestScoreRecord | null;
      latestSeriMap: Map<CategorySlug, LatestSeriStatus>;
    }
  >();

  for (const record of jemaatMap.values()) {
    accMap.set(record.id, {
      record,
      appearances: [],
      editionsSet: new Set<number>(),
      juara1: 0,
      juara2: 0,
      juara3: 0,
      gold: 0,
      silver: 0,
      bronze: 0,
      highestScore: null,
      latestSeriMap: new Map<CategorySlug, LatestSeriStatus>(),
    });
  }

  const fieldSizeByKey = new Map<string, number>();
  let latestEdition = 0;
  let earliestOfficialEdition = Number.POSITIVE_INFINITY;
  let totalOfficialEvents = 0;

  for (const { data: event } of parsedEvents) {
    if (!event.is_partial) {
      totalOfficialEvents += 1;
      if (event.edition > latestEdition) latestEdition = event.edition;
      if (event.edition < earliestOfficialEdition) earliestOfficialEdition = event.edition;
    }
    const computed = computeEventStandings(event, jemaatMap);
    if (computed.isGrouped) {
      for (const grp of ['Putra', 'Putri'] as const) {
        const cnt = computed.results.filter(
          (r) => r.group === grp && r.status === 'active' && r.score !== null
        ).length;
        fieldSizeByKey.set(`${event.edition}:${event.category}:${event.seri}:${grp}`, cnt);
      }
    } else {
      const cnt = computed.results.filter(
        (r) => r.status === 'active' && r.score !== null
      ).length;
      fieldSizeByKey.set(`${event.edition}:${event.category}:${event.seri}:_`, cnt);
    }
    const catMeta = getCategoryMeta(event.category);
    const yearTiers = getTiersForYear(event.category, event.edition);
    const categoryLabel = catMeta?.label ?? event.category;
    const seriSlug = getTierSlugFromCode(event.seri);
    const isSingleDivision = yearTiers.length <= 1;
    const seriLabel =
      yearTiers.find((t) => t.code === event.seri)?.label ??
      (event.seri === 'Umum' ? 'Umum' : `Seri ${event.seri}`);

    const seenInEventResults = new Set<string>();

    const trackLatestSeri = (acc: NonNullable<ReturnType<typeof accMap.get>>, eventUrl: string) => {
      if (isSingleDivision) return;
      const existing = acc.latestSeriMap.get(event.category);
      if (!existing || event.edition >= existing.year) {
        acc.latestSeriMap.set(event.category, {
          category: event.category,
          categoryLabel,
          seri: event.seri,
          seriLabel,
          year: event.edition,
          isChoir: CHOIR_CATEGORY_SLUGS.has(event.category),
          eventUrl,
        });
      }
    };

    for (const row of computed.results) {
      const acc = accMap.get(row.jemaat_id);
      if (!acc) continue;

      seenInEventResults.add(row.jemaat_id);
      acc.editionsSet.add(event.edition);

      const eventUrl = withBase(
        `/${event.edition}/${event.category}/${seriSlug}?q=${encodeURIComponent(acc.record.name)}`
      );

      trackLatestSeri(acc, eventUrl);

      // Standard 0–100 scale check (excludes bracket pts and 2023 cumulative band points > 100)
      const isStandardScaleScore =
        !computed.isBracket &&
        row.status === 'active' &&
        row.score !== null &&
        row.score <= 100;

      const validMedal: Medal | null = isStandardScaleScore ? row.medal : null;
      const predicate = medalToIndonesian(validMedal);

      if (!computed.isPartial) {
        if (row.rank === 1) acc.juara1 += 1;
        else if (row.rank === 2) acc.juara2 += 1;
        else if (row.rank === 3) acc.juara3 += 1;

        if (validMedal === 'Gold') acc.gold += 1;
        else if (validMedal === 'Silver') acc.silver += 1;
        else if (validMedal === 'Bronze') acc.bronze += 1;

        if (isStandardScaleScore && row.score !== null) {
          if (
            !acc.highestScore ||
            row.score > acc.highestScore.score ||
            (row.score === acc.highestScore.score && event.edition > acc.highestScore.year)
          ) {
            acc.highestScore = {
              score: row.score,
              year: event.edition,
              category: event.category,
              categoryLabel,
              seri: event.seri,
              seriLabel,
              eventUrl,
            };
          }
        }
      }

      const placement = computed.isBracket ? getPlacementBadge(row.round_reached) : null;

      acc.appearances.push({
        edition: event.edition,
        category: event.category,
        categoryLabel,
        seri: event.seri,
        seriSlug,
        seriLabel,
        isSingleDivision,
        isBracket: computed.isBracket,
        scoreUnit: computed.scoreUnit,
        rank: row.rank,
        score: row.score,
        rawScore: row.raw_score ?? null,
        medal: validMedal,
        predicate,
        roundReached: row.round_reached,
        placementLabel: placement?.label ?? null,
        group: row.group,
        team: row.team,
        peserta: row.peserta,
        pelatih: row.pelatih,
        venueJemaat: event.venue.jemaat,
        venueWilayah: event.venue.wilayah,
        dates: event.dates,
        session: row.stage?.on_stage && row.stage.on_stage !== '—' ? row.stage.on_stage : undefined,
        status: row.status,
        isPartial: computed.isPartial || undefined,
        eventUrl,
      });
    }

    // Registered participants in bracket events (e.g., CCPG) who did not appear in top results
    for (const participant of computed.participants) {
      if (seenInEventResults.has(participant.jemaat_id)) continue;
      const acc = accMap.get(participant.jemaat_id);
      if (!acc) continue;

      acc.editionsSet.add(event.edition);

      const eventUrl = withBase(
        `/${event.edition}/${event.category}/${seriSlug}?q=${encodeURIComponent(acc.record.name)}`
      );

      trackLatestSeri(acc, eventUrl);

      acc.appearances.push({
        edition: event.edition,
        category: event.category,
        categoryLabel,
        seri: event.seri,
        seriSlug,
        seriLabel,
        isSingleDivision,
        isBracket: computed.isBracket,
        scoreUnit: computed.scoreUnit,
        rank: null,
        score: null,
        medal: null,
        predicate: null,
        venueJemaat: event.venue.jemaat,
        venueWilayah: event.venue.wilayah,
        dates: event.dates,
        status: 'active',
        isRegisteredOnly: true,
        isPartial: computed.isPartial || undefined,
        teamsCount: participant.teams,
        eventUrl,
      });
    }
  }

  const profiles: JemaatProfile[] = [];
  const profileById = new Map<string, JemaatProfile>();

  for (const acc of accMap.values()) {
    acc.appearances.sort((a, b) => {
      if (b.edition !== a.edition) return b.edition - a.edition;
      const catDiff = (CATEGORY_ORDER.get(a.category) ?? 99) - (CATEGORY_ORDER.get(b.category) ?? 99);
      if (catDiff !== 0) return catDiff;
      return (a.rank ?? 999) - (b.rank ?? 999);
    });

    const latestSeriByCategory = Array.from(acc.latestSeriMap.values()).sort((a, b) => {
      if (a.isChoir !== b.isChoir) return a.isChoir ? -1 : 1;
      return (CATEGORY_ORDER.get(a.category) ?? 99) - (CATEGORY_ORDER.get(b.category) ?? 99);
    });

    const profile: JemaatProfile = {
      id: acc.record.id,
      name: acc.record.name,
      wilayah: acc.record.wilayah,
      kabupatenKota: getKabupatenKota(acc.record.wilayah),
      totalAppearances: acc.appearances.length,
      editionsParticipated: Array.from(acc.editionsSet).sort((a, b) => b - a),
      podiums: {
        juara1: acc.juara1,
        juara2: acc.juara2,
        juara3: acc.juara3,
        total: acc.juara1 + acc.juara2 + acc.juara3,
      },
      medals: {
        gold: acc.gold,
        silver: acc.silver,
        bronze: acc.bronze,
        total: acc.gold + acc.silver + acc.bronze,
      },
      highestScore: acc.highestScore,
      latestSeriByCategory,
      appearances: acc.appearances,
    };

    profiles.push(profile);
    profileById.set(profile.id, profile);
  }

  profiles.sort((a, b) => a.name.localeCompare(b.name, 'id'));

  return {
    profiles,
    profileById,
    totalEventsScanned: parsedEvents.length,
    totalOfficialEvents,
    earliestOfficialEdition:
      Number.isFinite(earliestOfficialEdition) ? earliestOfficialEdition : latestEdition,
    latestEdition,
    fieldSizeByKey,
  };
}

function getCache(): AggregationCache {
  if (!cachedAggregation) {
    cachedAggregation = buildAggregation();
  }
  return cachedAggregation;
}

/**
 * Returns all canonical congregation profiles (excluding placeholder entries such as unknown-jemaat).
 */
export function getAllJemaatProfiles(): JemaatProfile[] {
  return getCache().profiles.filter((p) => isLinkableJemaat(p.id));
}

export function getJemaatProfileBySlug(slug: string): JemaatProfile | undefined {
  if (!isLinkableJemaat(slug)) return undefined;
  return getCache().profileById.get(slug);
}

export function getTotalEventsScanned(): number {
  return getCache().totalEventsScanned;
}

export function getOfficialEventsCount(): number {
  return getCache().totalOfficialEvents;
}

export function getEarliestOfficialEditionYear(): number {
  return getCache().earliestOfficialEdition;
}

export function getLatestEditionYear(): number {
  return getCache().latestEdition;
}

export function getEventActiveFieldSize(
  edition: number,
  category: string,
  seri: string,
  group?: 'Putra' | 'Putri'
): number {
  return (
    getCache().fieldSizeByKey.get(`${edition}:${category}:${seri}:${group ?? '_'}`) ?? 0
  );
}
