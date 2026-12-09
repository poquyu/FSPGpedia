import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const jemaat = defineCollection({
  loader: file('src/data/jemaat.yaml'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    wilayah: z.string(),
  }),
});

const stageScheduleSchema = z.object({
  persiapan_a: z.string().optional(),
  persiapan_b: z.string().optional(),
  meditasi: z.string(),
  on_stage: z.string(),
  verifikasi: z.string(),
});

const eventResultSchema = z.object({
  nomor_urut: z.number().int().positive().nullable(),
  jemaat_id: z.string(),
  team: z.string().optional(),
  round_reached: z.string().optional(),
  /** Youth Singer: Putra / Putri grouping (ranked separately) */
  group: z.enum(['Putra', 'Putri']).optional(),
  /** Youth Singer: participant (singer) name */
  peserta: z.string().optional(),
  prelim_no: z.number().int().positive().optional(),
  prelim_score: z.number().optional(),
  pelatih: z.string().optional(),
  score: z.number().nullable(),
  /** Manual placement override when score is unavailable (e.g., partial press recaps) */
  manual_rank: z.number().int().positive().optional(),
  /** Raw jury score prior to +2 Ibadah Pembukaan bonus / technical penalties */
  raw_score: z.number().nullable().optional(),
  /** Whether the congregation attended Ibadah Pembukaan (+2 bonus) */
  ibadah_buka: z.boolean().nullable().optional(),
  /** Official committee note (penalty, disqualification, DNA reason) */
  keterangan: z.string().nullable().optional(),
  status: z.enum(['active', 'dna', 'absent']),
  stage: stageScheduleSchema.optional(),
});

const eventParticipantSchema = z.object({
  jemaat_id: z.string(),
  teams: z.number().int().positive(),
});

const roundSlotEntrySchema = z.object({
  slot: z.number().int().positive(),
  team: z.string(),
  jemaat_id: z.string(),
  points: z.number(),
});

const finalRoundEntrySchema = z.object({
  placement: z.enum(['Champion', 'Runner Up 1', 'Runner Up 2']),
  team: z.string(),
  jemaat_id: z.string(),
  points: z.number(),
});

const eventRoundsSchema = z.object({
  perempat_final: z.array(roundSlotEntrySchema).optional(),
  semi_final: z.array(roundSlotEntrySchema).optional(),
  final: z.array(finalRoundEntrySchema).optional(),
});

const eventLinksSchema = z.object({
  instagram: z
    .object({
      label: z.string(),
      url: z.string().url().optional(),
    })
    .optional(),
  livestreams: z
    .array(
      z.object({
        label: z.string(),
        url: z.string().url().optional(),
      })
    )
    .optional(),
});

const stageAnnouncementSchema = z.object({
  after_nomor_urut: z.number().int().positive(),
  label: z.string(),
  time: z.string(),
});

const preliminaryEntrySchema = z.object({
  no: z.number().int().positive(),
  session: z.string(),
  group: z.enum(['Putra', 'Putri']).optional(),
  jemaat_id: z.string(),
  team: z.string().optional(),
  score: z.number(),
  qualified: z.boolean().optional(),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/events' }),
  schema: z.object({
    edition: z.number().int(),
    category: z.enum([
      'small-choir',
      'big-choir',
      'vocal-group',
      'equal-choir',
      'male-choir',
      'ccpg',
      'band-rohani',
      'teater-rohani',
      'tarian-kreatif',
      'rebana',
      'banners',
      'youth-singer',
      'kolintang',
      'masamper',
    ]),
    seri: z.enum(['S', 'A1', 'A', 'B', 'Umum', 'Male', 'Female']),
    dates: z.string(),
    venue: z.object({
      jemaat: z.string(),
      wilayah: z.string(),
      location: z.string().optional(),
      maps_url: z.string().url().optional(),
    }),
    format: z.enum(['table', 'bracket']).optional(),
    score_unit: z.string().optional(),
    /** True when official KPPS recap was not obtained and entries come from partial public sources */
    is_partial: z.boolean().optional(),
    notes: z.string().optional(),
    links: eventLinksSchema.optional(),
    stage_notes: z.string().optional(),
    announcements: z.array(stageAnnouncementSchema).optional(),
    participants: z.array(eventParticipantSchema).optional(),
    rounds: eventRoundsSchema.optional(),
    preliminary: z.array(preliminaryEntrySchema).optional(),
    results: z.array(eventResultSchema),
  }),
});

const jemaatBio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jemaat-bio' }),
  schema: z.object({
    title: z.string().optional(),
    summary: z.string().optional(),
    established: z.string().optional(),
    updated: z.string().optional(),
  }),
});

export const collections = { jemaat, events, jemaatBio };
