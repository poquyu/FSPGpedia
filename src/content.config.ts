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
  pelatih: z.string().optional(),
  score: z.number().nullable(),
  status: z.enum(['active', 'dna', 'absent']),
  stage: stageScheduleSchema.optional(),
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

const events = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/events' }),
  schema: z.object({
    edition: z.number().int(),
    category: z.enum([
      'small-choir',
      'big-choir',
      'vocal-group',
      'band-rohani',
      'ccpg',
    ]),
    seri: z.enum(['S', 'A1', 'A', 'B']),
    dates: z.string(),
    venue: z.object({
      jemaat: z.string(),
      wilayah: z.string(),
    }),
    notes: z.string().optional(),
    links: eventLinksSchema.optional(),
    stage_notes: z.string().optional(),
    announcements: z.array(stageAnnouncementSchema).optional(),
    results: z.array(eventResultSchema),
  }),
});

export const collections = { jemaat, events };
