import type { EditionMetadata } from './panduan';
import { withBase } from './constants';

export const SITE_ORIGIN = 'https://fspgpedia.web.id';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getEditionOgImagePath(year: number): string {
  const knownYears = new Set([2026, 2025, 2024, 2023, 2022, 2021, 2019]);
  return knownYears.has(year)
    ? `/images/og-fspg-${year}.jpg`
    : '/images/og-fspgpedia.jpg';
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  origin: URL | string = SITE_ORIGIN
): Record<string, unknown> {
  const base = typeof origin === 'string' ? origin : origin.toString();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: new URL(withBase(item.path), base).toString(),
    })),
  };
}

const EDITION_ISO_DATES: Record<number, { startDate: string; endDate: string }> = {
  2026: { startDate: '2026-11-20', endDate: '2026-11-22' },
  2025: { startDate: '2025-10-10', endDate: '2025-10-12' },
  2024: { startDate: '2024-10-18', endDate: '2024-10-20' },
  2023: { startDate: '2023-11-03', endDate: '2023-11-05' },
  2022: { startDate: '2022-10-21', endDate: '2022-10-23' },
  2021: { startDate: '2021-11-12', endDate: '2021-11-14' },
  2019: { startDate: '2019-08-22', endDate: '2019-08-24' },
};

export function buildEditionEventJsonLd(
  meta: EditionMetadata,
  origin: URL | string = SITE_ORIGIN
): Record<string, unknown> {
  const base = typeof origin === 'string' ? origin : origin.toString();
  const iso = EDITION_ISO_DATES[meta.year];
  const eventUrl = new URL(withBase(`/${meta.year}`), base).toString();
  const imageUrl = new URL(withBase(getEditionOgImagePath(meta.year)), base).toString();

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: meta.title,
    description: `${meta.title} — “${meta.theme}”. ${meta.welcomeText}`,
    ...(iso ? { startDate: iso.startDate, endDate: iso.endDate } : {}),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    url: eventUrl,
    image: [imageUrl],
    inLanguage: 'id-ID',
    location: {
      '@type': 'Place',
      name: meta.hostRegion,
      address: {
        '@type': 'PostalAddress',
        addressLocality: meta.locationBadge,
        addressRegion: 'Sulawesi Utara',
        addressCountry: 'ID',
      },
    },
    organizer: {
      '@type': 'Organization',
      name: 'Komisi Pelayanan Pemuda Sinode (KPPS) GMIM',
    },
  };
}
