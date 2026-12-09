import type { CategorySlug, TierCode } from './constants';

export interface PanduanSectionBlock {
  title: string;
  items: string[];
}

export interface PanduanFeeItem {
  label: string;
  amount: string;
}

export interface PanduanPrizeItem {
  rank: string;
  reward: string;
}

export interface PanduanLinkItem {
  label: string;
  url?: string;
}

export interface PanduanLinks {
  instagram?: PanduanLinkItem;
  livestreams?: PanduanLinkItem[];
}

export const BUKU_PANDUAN_DRIVE_URL_2026 =
  'https://drive.google.com/drive/folders/1cX8Zwcx3Dd-O7s6YHSMfQ916QnHLNhJo';

export interface EditionMetadata {
  year: number;
  title: string;
  locationBadge: string;
  theme: string;
  subTheme?: string;
  bibleVerse?: string;
  logoPath?: string;
  logoAlt?: string;
  logoWidth?: number;
  logoHeight?: number;
  welcomeText: string;
  hostRegion: string;
  hostDetail: string;
  openingService: string;
  competitionDates: string;
  committeeChair: string;
  kppsLeadership: string;
  driveUrl?: string;
  instagram?: {
    label: string;
    url: string;
  };
  isPartial?: boolean;
  accent: {
    badge: string;
    themeText: string;
    logoBg: string;
    crestBg: string;
    crestBorder: string;
    crestText: string;
  };
}

export const EDITIONS_META: Record<number, EditionMetadata> = {
  2026: {
    year: 2026,
    title: 'Festival Seni Pemuda Gereja (FSPG) se-Sinode GMIM 2026',
    locationBadge: 'Kota Tomohon',
    theme: 'Singsingkan Lenganmu, Teruskan Pelayanan',
    bibleVerse: '1 Korintus 15:58',
    logoPath: '/images/fspg-2026-logo.png',
    logoAlt: 'Logo Resmi FSPG GMIM 2026 Tomohon — Singsingkan Lenganmu, Teruskan Pelayanan',
    logoWidth: 520,
    logoHeight: 827,
    welcomeText:
      '“Karena itu, saudara-saudaraku yang terkasih, berdirilah teguh, jangan goyah, dan giatlah selalu dalam pekerjaan Tuhan! Sebab kamu tahu bahwa dalam persekutuan dengan Tuhan jerih payahmu tidak sia-sia.”',
    hostRegion: 'Wilayah Tomohon (14 Jemaat Penyelenggara)',
    hostDetail: 'Tomohon I, Tomohon V, Tomohon Sentrum & Kakaskasen',
    openingService: 'Minggu, 15 Nov 2026 · 16.00 WITA (GMIM Nazaret Matani)',
    competitionDates: '20–22 November 2026 (09.00 WITA – selesai)',
    committeeChair:
      'Dkn. Oktavianus P. Mende, SH, M.Kn (Ketua Umum) · Pnt. dr. Elim E. P. Rau, M.Kes (Ketua Harian)',
    kppsLeadership:
      'Pnt. Rio A. J. Dondokambey, B.Sc, MM (Ketua) · Pnt. Fristo Saul, SM (Sekretaris)',
    driveUrl: BUKU_PANDUAN_DRIVE_URL_2026,
    accent: {
      badge: 'border-pink-200 bg-pink-50 text-pink-800',
      themeText: 'text-purple-800',
      logoBg: 'from-pink-50/40 via-slate-50 to-white',
      crestBg: 'from-pink-600 to-purple-800',
      crestBorder: 'border-pink-200',
      crestText: 'text-pink-700',
    },
  },
  2025: {
    year: 2025,
    title: 'Festival Seni Pemuda Gereja (FSPG) se-Sinode GMIM 2025',
    locationBadge: 'Tondano · Minahasa',
    theme: "God's Grace: Serving Him and Others",
    subTheme: 'Diberkati untuk Jadi Berkat',
    bibleVerse: 'Yohanes 6:9',
    logoPath: '/images/fspg-2025-logo.png',
    logoAlt: "Logo Resmi FSPG GMIM 2025 Tondano — God's Grace: Serving Him and Others",
    logoWidth: 678,
    logoHeight: 532,
    welcomeText:
      'Mengangkat kisah seorang anak dengan lima roti dan dua ikan di tangan Yesus — melambangkan kasih karunia Allah yang bekerja lewat talenta pemuda untuk memuliakan Tuhan dan melayani sesama.',
    hostRegion: 'Wilayah Tondano II & Tondano V (15 Jemaat Penyelenggara)',
    hostDetail: 'Kabupaten Minahasa · Wilayah Tondano II & Tondano V',
    openingService: 'Minggu, 19 Okt 2025 · 16.00 WITA (Wale Ne Tou Tondano)',
    competitionDates: '24–26 Oktober 2025',
    committeeChair:
      'Drs. Riviva W. Maringka, M.Si (Ketua Umum) · Dkn. Johnny Tendean, AP., M.AP (Ketua Harian)',
    kppsLeadership:
      'Pnt. Rio A. J. Dondokambey, BS., MM (Ketua) · Pnt. Frysto Saul, SM (Sekretaris)',
    accent: {
      badge: 'border-teal-200 bg-teal-50 text-teal-800',
      themeText: 'text-teal-800',
      logoBg: 'from-teal-50/40 via-slate-50 to-white',
      crestBg: 'from-teal-600 to-emerald-800',
      crestBorder: 'border-teal-200',
      crestText: 'text-teal-700',
    },
  },
  2024: {
    year: 2024,
    title: 'Festival Seni Pemuda Gereja (FSPG) se-Sinode GMIM 2024',
    locationBadge: 'Kawangkoan · Minahasa',
    theme: 'Simfoni Menghadirkan Harmoni',
    subTheme:
      'Semangat Obor Pembangunan Ciptakan Keindahan dalam Solidaritas, Biarlah Tuhan Semakin Besar, dan Aku Semakin Kecil',
    bibleVerse: 'Yohanes 3:30',
    logoPath: '/images/fspg-2024-logo.png',
    logoAlt: 'Logo Resmi FSPG GMIM 2024 Kawangkoan — Simfoni Menghadirkan Harmoni',
    logoWidth: 560,
    logoHeight: 724,
    welcomeText:
      'Menjadikan seni sebagai medium mempererat persaudaraan, membangun kebersamaan, serta memperkokoh iman Pemuda GMIM dalam cinta kasih dan solidaritas.',
    hostRegion: 'Wilayah Kawangkoan (9 Jemaat Penyelenggara)',
    hostDetail: 'Kabupaten Minahasa · Wilayah Kawangkoan',
    openingService: 'Minggu, 20 Okt 2024 · 17.00 WITA (Stadion S.H. Sarundajang)',
    competitionDates: '25–27 Oktober 2024',
    committeeChair:
      'Pnt. Dr. Lynda D. Watania, MM., M.Si (Ketua Umum) · Pnt. dr. Maya Rambitan, M.Kes (Ketua Harian)',
    kppsLeadership:
      'Pnt. Rio A. J. Dondokambey, BS., MM (Ketua) · Pnt. Frysto Saul, SM (Sekretaris)',
    accent: {
      badge: 'border-purple-200 bg-purple-50 text-purple-800',
      themeText: 'text-purple-800',
      logoBg: 'from-purple-50/50 via-slate-50 to-white',
      crestBg: 'from-purple-700 to-fuchsia-700',
      crestBorder: 'border-purple-200',
      crestText: 'text-purple-700',
    },
  },
  2023: {
    year: 2023,
    title: 'Festival Seni Pemuda Gereja (FSPG) se-Sinode GMIM 2023',
    locationBadge: 'Kalawat Raya · Minahasa Utara',
    theme: 'Expressions of Faith: Art Beyond Words',
    subTheme: 'Ekspresi Iman: Seni Melampaui Kata-kata',
    logoPath: '/images/fspg-2023-logo.png',
    logoAlt: 'Logo Resmi FSPG GMIM 2023 Kalawat Raya — Expressions of Faith: Art Beyond Words',
    logoWidth: 622,
    logoHeight: 426,
    welcomeText:
      'Wadah bagi Pemuda GMIM Obor Pembangunan untuk mengekspresikan iman, puji-pujian, dan cinta kasih kepada Tuhan melalui karya dan kreativitas seni.',
    hostRegion: 'Wilayah Kalawat Raya (15 Lokasi Lomba)',
    hostDetail: 'Kabupaten Minahasa Utara · Kalawat I, II, III & IV',
    openingService: 'Sabtu, 28 Okt 2023 (Kompleks Bendungan Kuwil Kawangkoan)',
    competitionDates: '3–5 November 2023',
    committeeChair: 'Joune Ganda, SE, MAP (Ketua Umum)',
    kppsLeadership:
      'Pnt. Rio A. J. Dondokambey, B.S, MM (Ketua) · Pnt. Frysto Saul, SM (Sekretaris)',
    accent: {
      badge: 'border-rose-200 bg-rose-50 text-rose-900',
      themeText: 'text-rose-900',
      logoBg: 'from-rose-50/45 via-slate-50 to-white',
      crestBg: 'from-rose-900 via-pink-900 to-fuchsia-950',
      crestBorder: 'border-rose-200',
      crestText: 'text-rose-800',
    },
  },
  2022: {
    year: 2022,
    title: 'Festival Seni Pemuda Gereja (FSPG) se-Sinode GMIM 2022',
    locationBadge: 'Manado Timur · Kota Manado',
    theme: 'The Precious Talents For Christ',
    subTheme:
      'Bersama seluruh orang percaya, Pemuda GMIM senantiasa mempersembahkan talenta yang Tuhan anugerahkan untuk kemuliaan nama-Nya.',
    bibleVerse: 'Roma 11:36; Kolose 3:16',
    logoPath: '/images/fspg-2022-logo.png',
    logoAlt: 'Logo Resmi FSPG GMIM 2022 Wilayah Manado Timur II, V & VI — The Precious Talents For Christ',
    logoWidth: 680,
    logoHeight: 391,
    welcomeText:
      '“Sebab segala sesuatu adalah dari Dia, dan oleh Dia, dan kepada Dia: Bagi Dialah kemuliaan sampai selama-lamanya!”',
    hostRegion: 'Wilayah Manado Timur II, V & VI (15 Jemaat Penyelenggara)',
    hostDetail: 'Kota Manado · Manado Timur II (5), V (5) & VI (5)',
    openingService: 'Jumat, 21 Okt 2022 · 09.00 WITA (Lapangan Sparta Tikala)',
    competitionDates: '21–23 Oktober 2022',
    committeeChair:
      'Dkn. Glady E.P. Kandouw, SE (Ketua Umum) · Pnt. Haposan D.P. Saragih, SH, MH (Sekretaris Umum)',
    kppsLeadership:
      'Pnt. Rio A. J. Dondokambey, BS (Ketua) · Pnt. Frysto Saul (Sekretaris)',
    instagram: {
      label: '@fspg22',
      url: 'https://www.instagram.com/fspg22/',
    },
    accent: {
      badge: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-900',
      themeText: 'text-indigo-900',
      logoBg: 'from-fuchsia-50/45 via-indigo-50/30 to-white',
      crestBg: 'from-indigo-950 via-purple-900 to-pink-700',
      crestBorder: 'border-fuchsia-200',
      crestText: 'text-fuchsia-800',
    },
  },
  2021: {
    year: 2021,
    title: 'Festival Seni Pemuda Gereja (FSPG) se-Sinode GMIM 2021 (Special Edition)',
    locationBadge: 'Tondano III · Minahasa',
    theme: 'Aku adalah yang awal dan akhir',
    subTheme: 'Samua cuma for TUHAN · Edisi Khusus Pandemi (Tanpa Pembagian Seri)',
    bibleVerse: 'Wahyu 22:12-13; Kolose 3:23',
    logoPath: '/images/fspg-2021-logo.png',
    logoAlt: 'Logo Resmi FSPG GMIM 2021 Wilayah Tondano III',
    logoWidth: 846,
    logoHeight: 886,
    welcomeText:
      'Digelar sebagai edisi khusus di tengah pandemi COVID-19 dengan penerapan protokol kesehatan ketat serta peniadaan pembagian kelas/seri lomba. Jadwal semula (27–29 Agustus & 3–5 September 2021) disesuaikan pelaksanaannya pada 12–14 November 2021.',
    hostRegion: 'Wilayah Tondano III (Kabupaten Minahasa)',
    hostDetail: 'Auditorium UNIMA Tondano & jemaat-jemaat Wilayah Tondano III / sekitarnya',
    openingService: 'Jumat, 12 November 2021 (Auditorium UNIMA Tondano)',
    competitionDates: '12–14 November 2021 (jadwal awal poster: 27–29 Agt & 3–5 Sep 2021)',
    committeeChair: 'Dr. (HC) Robby Dondokambey, S.Si (Ketua Umum Panitia)',
    kppsLeadership: 'Pnt. dr. Pricilia Tangel (Ketua KPPSG)',
    instagram: {
      label: '@FSPG_2021',
      url: 'https://www.instagram.com/fspg_2021/',
    },
    isPartial: true,
    accent: {
      badge: 'border-red-200 bg-red-50 text-red-900',
      themeText: 'text-purple-900',
      logoBg: 'from-red-50/45 via-purple-50/35 to-white',
      crestBg: 'from-red-700 via-purple-800 to-indigo-950',
      crestBorder: 'border-red-200',
      crestText: 'text-red-800',
    },
  },
  2019: {
    year: 2019,
    title: 'Festival Seni Pemuda Gereja (FSPG) se-Sinode GMIM 2019',
    locationBadge: 'Manado Teling · Kota Manado',
    theme: 'Precious In God',
    subTheme: 'Oleh karena engkau berharga di mata-Ku dan mulia, dan Aku ini mengasihi engkau.',
    bibleVerse: 'Yesaya 43:4a',
    logoPath: '/images/fspg-2019-logo.png',
    logoAlt: 'Logo Resmi FSPG GMIM 2019 Wilayah Manado Teling',
    logoWidth: 888,
    logoHeight: 886,
    welcomeText:
      'Diselenggarakan di Wilayah Manado Teling, Kota Manado, menghimpun pemuda gereja se-Sinode GMIM dalam cabang paduan suara berseri, vokal grup, tarian rohani, teater, band rohani, youth singer, dan CCPG.',
    hostRegion: 'Wilayah Manado Teling (Kota Manado)',
    hostDetail: '±10 Jemaat Penyelenggara di Wilayah Manado Teling (a.l. GMIM Sion Teling Sentrum & GMIM Eben Haezar Bumi Beringin)',
    openingService: 'Kamis, 22 Agustus 2019',
    competitionDates: '22–24 Agustus 2019',
    committeeChair: 'Pnt. dr. Youla Z. Wurangian-Onibala, SH, MH (Ketua Umum Panitia)',
    kppsLeadership: 'Pnt. dr. Priscillia Tabitha Tangel (Ketua KPPSG)',
    instagram: {
      label: '@FSPG2019MANADO',
      url: 'https://www.instagram.com/fspg2019manado/',
    },
    accent: {
      badge: 'border-teal-200 bg-teal-50 text-teal-900',
      themeText: 'text-teal-900',
      logoBg: 'from-teal-50/45 via-emerald-50/35 to-white',
      crestBg: 'from-teal-800 via-emerald-700 to-slate-900',
      crestBorder: 'border-teal-200',
      crestText: 'text-teal-800',
    },
  },
};

export const EDITION_META_2026: EditionMetadata = EDITIONS_META[2026];

export function getEditionMeta(year: number): EditionMetadata | undefined {
  return EDITIONS_META[year];
}

export interface TierOfficialMeta {
  hostJemaat: string;
  hostWilayah: string;
  /** Official competition venue/place; if same as hostJemaat, displays "Gedung Gereja" */
  location: string;
  mapsUrl: string;
  dates: string;
  time?: string;
  links?: PanduanLinks;
  tierHighlightTitle: string;
  tierRules: string[];
  prizes: PanduanPrizeItem[];
}

export interface CategoryPanduan {
  officialName: string;
  summary: string;
  mandatorySong?: {
    title: string;
    composer: string;
    key?: string;
    owner: string;
    note?: string;
  };
  registrationFees: PanduanFeeItem[];
  sections: PanduanSectionBlock[];
  tiers: Partial<Record<TierCode, TierOfficialMeta>>;
}

export const GENERAL_RULES_2026: PanduanSectionBlock = {
  title: 'Ketentuan Umum FSPG 2026',
  items: [
    'Tema FSPG 2026: "Singsingkan Lenganmu, Teruskan Pelayanan" (1 Korintus 15:58), diselenggarakan di Wilayah Tomohon (14 jemaat penyelenggara di Wilayah Tomohon I, Tomohon V, Tomohon Sentrum, dan Kakaskasen).',
    'Batik Pemuda GMIM diwajibkan berada pada baju peserta; jika tidak memakai batik akan dikurangi 1 poin (disesuaikan dengan sistem penilaian masing-masing kategori lomba).',
    'Peserta yang hadir dalam Ibadah Pembukaan (Minggu, 15 November 2026 pukul 16.00 WITA di GMIM Nazaret Matani) mendapatkan tambahan nilai 2 poin.',
    'Peserta yang tampil tidak sesuai dengan nomor urut akan dikurangi 1 poin. Apabila keterlambatan naik panggung disebabkan kelalaian panitia, tidak ada pengurangan poin dan peserta dipindahkan ke urutan terakhir pada hari tersebut.',
    'Jemaat yang mengikuti minimal 5 cabang lomba berbeda berhak memperoleh hak khusus untuk memilih nomor urut.',
    'Range nilai juri di semua kategori lomba maksimal 2 poin (disesuaikan nilainya); pemilihan juri diputuskan oleh KPPSG dan panitia wajib berkoordinasi dengan Konsultan/POKJA/KPPSG untuk keputusan teknis.',
    'Batas waktu pengajuan protes adalah 1 minggu melalui surat resmi yang ditandatangani Penatua dan diunggah di SIT Pemuda GMIM dengan uang jaminan protes Rp 1.000.000 (dikembalikan bila terbukti benar, tidak dikembalikan bila tidak terbukti).',
    'Dilarang melayangkan protes di media sosial; pelanggaran dikenakan surat teguran hingga diskualifikasi.',
    'Pendaftaran ditutup H-3 Technical Meeting II (TM II: Sabtu, 24 Oktober 2026 di GMIM Baitani Matani). Transfer biaya pendaftaran ke Rekening BANK SULUTGO 00902115566777 a.n. Komisi Pemuda Sinode GMIM.',
    'Closing Ceremony dan penyerahan hadiah dilaksanakan paling lambat 4 minggu setelah kegiatan.',
  ],
};

const SHARED_CHOIR_ADMIN_SECTIONS: PanduanSectionBlock[] = [
  {
    title: 'Keanggotaan Peserta & Kelengkapan Administrasi',
    items: [
      'Setiap peserta/penyanyi terdaftar sebagai anggota Pemuda GMIM di jemaat pengutus.',
      'Usia 30+ tahun yang belum menikah dan belum terdaftar sebagai anggota P/KB atau W/KI tidak dibatasi.',
      'Usia di bawah 17 tahun (remaja 12–16 tahun) dibatasi maksimal 20% dari jumlah peserta jemaat bersangkutan.',
      'Setiap jemaat wajib memasukkan dokumen negara (KTP / Akta Kelahiran / Kartu Keluarga) pada saat verifikasi.',
    ],
  },
  {
    title: 'Dirigen / Conductor',
    items: [
      'Dirigen ditentukan oleh kelompok paduan suara bersangkutan dan merupakan anggota jemaat yang terdaftar sebagai warga GMIM.',
      'Setiap dirigen dapat membawa maksimal 2 tumpukan paduan suara untuk setiap kategori.',
      'Jika dirigen sakit pada saat tampil, dapat diganti oleh dirigen yang telah didaftarkan untuk lagu berikutnya (penggantian hanya untuk kasus tertentu, tidak termasuk bentrok jadwal tim lain).',
    ],
  },
  {
    title: 'Pembawaan Lagu & Kriteria Penilaian',
    items: [
      'Lagu wajib dibawakan sesuai partitur/teks dari panitia; peserta diperbolehkan membawakan seluruh lagu dengan atau tanpa membawa partitur/teks.',
      'Pengambilan nada dasar dilakukan oleh dirigen atau penampil lainnya dengan suara manusia atau alat bantu nada.',
      'Saat tampil, paduan suara tidak diperbolehkan menghentikan atau mengulang lagu dengan alasan apa pun kecuali atas permintaan juri.',
      'Aspek penilaian: sonoritas, intonasi, intensitas, warna suara, ketepatan dan kematangan suara, attack & release, irama dan birama, balance, pernapasan, pengkalimatan, tempo, dinamika, interpretasi, kerapian, kewajaran sikap, keserasian, ketertiban, penguasaan publik, dan disiplin estetika paduan suara.',
      'Bobot penilaian: Seri S / A1 / A = Lagu Wajib 40%, Lagu Pilihan I 30%, Lagu Pilihan II 30%; Seri B = Lagu Wajib 60%, Lagu Bebas Rohani 40%.',
      'Kualifikasi medali: Gold (80,00–90,00 / 8.00–9.00), Silver (70,00–79,99 / 7.00–7.99), dan Bronze (60,00–69,99 / 6.00–6.99). Nilai tertinggi ditetapkan sebagai Juara I, II, dan III.',
    ],
  },
  {
    title: 'Alur Panggung, Larangan & Pengaturan Tambahan',
    items: [
      'Sebelum naik panggung peserta melewati 1 tempat Verifikasi Faktual dan 3 ruang persiapan: Persiapan I (latihan 40 menit, dibagi jalur Persiapan A dan B) → Meditasi (dilarang berlatih/bersuara; pemberian cap tinta kontrol jumlah penyanyi).',
      'Jika ditemukan penyanyi yang tampil pada dua tumpukan paduan suara, kedua jemaat bersangkutan langsung dikenakan sanksi DISKUALIFIKASI.',
      'Peserta yang melanggar ketentuan dikenakan sanksi DISKUALIFIKASI. Jika tidak berpartisipasi pada FSPG berjalan, secara otomatis terdegradasi dan diganti sesuai peringkat.',
      'Pindah kategori lomba dari Big Choir ke Small Choir atau sebaliknya dimulai kembali dari awal (Seri B).',
      'Verifikasi dilakukan 2 tahap untuk uji publik setelah nilai keluar, dan catatan juri langsung dibagikan setelah pengumuman nilai.',
      'Diperbolehkan memakai iringan MIDI jika pengiring terlambat/terkendala dengan segala konsekuensi ditanggung peserta. Panggung tidak diperkenankan menggunakan karpet, dan 1 kategori lomba hanya memakai 1 venue.',
    ],
  },
];

const CHOIR_FEES: PanduanFeeItem[] = [
  { label: 'Pendaftaran', amount: 'Rp 350.000 / tumpukan' },
  { label: 'Tanda Peserta', amount: 'Rp 5.000 / orang' },
  { label: 'Tanda Dirigen', amount: 'Rp 50.000' },
  { label: 'Tanda Official', amount: 'Rp 50.000 / orang' },
];

export const PANDUAN_2026: Partial<Record<CategorySlug, CategoryPanduan>> = {
  'small-choir': {
    officialName: 'Paduan Suara — Small Choir',
    summary:
      'Paduan suara campuran (SATB) berjumlah 20–40 penyanyi ditambah 1 orang dirigen dan/atau pemusik di atas panggung.',
    mandatorySong: {
      title: 'Hymne Pemuda GMIM',
      composer: 'Ronald Pohan',
      key: 'Do = F (mutlak)',
      owner: 'Komisi Pelayanan Pemuda Sinode GMIM',
      note: 'Nada dasar bersifat mutlak dan diiringi dengan piano.',
    },
    registrationFees: CHOIR_FEES,
    sections: [
      {
        title: 'Ketentuan Khusus Small Choir',
        items: [
          'Paduan suara campuran (Sopran, Alto, Tenor, Bass).',
          'Jumlah penyanyi terdiri dari 20–40 orang; penampil di atas panggung adalah penyanyi ditambah 1 orang dirigen dan/atau pemain musik.',
          'Seri S, A1, dan A membawakan 3 lagu dengan lama penampilan maksimal 20 menit terhitung sejak nada pertama dibunyikan (durasi lagu).',
          'Seri B membawakan 2 lagu (Lagu Wajib dan Lagu Bebas Rohani) dengan lama penampilan maksimal 15 menit.',
        ],
      },
      ...SHARED_CHOIR_ADMIN_SECTIONS,
    ],
    tiers: {
      S: {
        hostJemaat: 'GMIM Elim Kolongan',
        hostWilayah: 'Tomohon I',
        location: 'Wale Syalom',
        mapsUrl: 'https://maps.app.goo.gl/8icJ4bEQXiWQg9oY8',
        dates: 'Minggu, 22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@fspg2026_smallchoira1s',
            url: 'https://www.instagram.com/fspg2026_smallchoira1s/',
          },
          livestreams: [
            {
              label: 'Livestream Seri S',
              url: 'https://www.youtube.com/watch?v=sU-sxVuZmqU',
            },
          ],
        },
        tierHighlightTitle: 'Ketentuan Khusus Small Choir Seri S',
        tierRules: [
          'Membawakan 3 lagu: (1) Lagu Wajib Hymne Pemuda GMIM (Do = F, iringan piano), (2) Lagu Pilihan Rohani Kristen Terikat karya komposisi komponis kelahiran tahun 1400–1750 (bukan aransemen), dan (3) Lagu Bebas Rohani Kristen.',
          'Sebagai seri teratas, wajib membawakan minimal 1 lagu secara a cappella.',
          'Lama penampilan maksimal 20 menit terhitung sejak nada pertama dibunyikan; bobot penilaian 40% Lagu Wajib, 30% Lagu Pilihan I, 30% Lagu Pilihan II.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 4.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 3.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
        ],
      },
      A1: {
        hostJemaat: 'GMIM Elim Kolongan',
        hostWilayah: 'Tomohon I',
        location: 'Wale Syalom',
        mapsUrl: 'https://maps.app.goo.gl/8icJ4bEQXiWQg9oY8',
        dates: 'Sabtu, 21 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@fspg2026_smallchoira1s',
            url: 'https://www.instagram.com/fspg2026_smallchoira1s/',
          },
          livestreams: [
            {
              label: '21 Nov (Part 1)',
              url: 'https://www.youtube.com/watch?v=TWhIsMVMeZc',
            },
            {
              label: '21 Nov (Part 2)',
              url: 'https://www.youtube.com/watch?v=Cwimys8_8hg',
            },
          ],
        },
        tierHighlightTitle: 'Ketentuan Khusus Small Choir Seri A1',
        tierRules: [
          'Membawakan 3 lagu: (1) Lagu Wajib Hymne Pemuda GMIM (Do = F, iringan piano), (2) 1 lagu Rohani dari komposer/arranger Indonesia, dan (3) Lagu Bebas Rohani Kristen.',
          'Lagu pilihan minimal dalam komposisi 4 suara (SATB) dan dibawakan secara bebas (a cappella atau iringan).',
          'Ketiga lagu dibawakan bebas urutannya, lama penampilan maksimal 20 menit terhitung sejak nada pertama dibunyikan; bobot 40% / 30% / 30%.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 3.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 2.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
        ],
      },
      A: {
        hostJemaat: 'GMIM Baitani Matani',
        hostWilayah: 'Tomohon I',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Baitani+Matani%2C+Tomohon+Tengah%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg_baitanimatani',
            url: 'https://www.instagram.com/panlokfspg_baitanimatani/',
          },
          livestreams: [
            {
              label: '20 Nov (Part 1)',
              url: 'https://www.youtube.com/watch?v=xGadnp3IDeI',
            },
            {
              label: '20 Nov (Part 2)',
              url: 'https://www.youtube.com/watch?v=FN3h2hunwII',
            },
          ],
        },
        tierHighlightTitle: 'Ketentuan Khusus Small Choir Seri A',
        tierRules: [
          'Membawakan 3 lagu: (1) Lagu Wajib Hymne Pemuda GMIM (Do = F, iringan piano), (2) wajib membawa 1 lagu Rohani dari komposer/arranger asal Indonesia, dan (3) Lagu Bebas Rohani Kristen.',
          'Lagu pilihan minimal 4 suara (Sopran-Alto-Tenor-Bass) dan dibawakan secara bebas (a cappella atau iringan).',
          'Ketiga lagu dibawakan dengan urutan bebas, lama penampilan maksimal 20 menit terhitung sejak nada pertama dibunyikan; bobot 40% / 30% / 30%.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 3.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
      B: {
        hostJemaat: 'GMIM Bukit Zaitun Kumelembuai',
        hostWilayah: 'Tomohon V',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Bukit+Zaitun+Kumelembuai%2C+Tomohon+Timur%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspgsmallchoir2026',
            url: 'https://www.instagram.com/panlokfspgsmallchoir2026/',
          },
          livestreams: [
            {
              label: '20 Nov',
              url: 'https://www.youtube.com/watch?v=KzIjqGkw4-U',
            },
            {
              label: '21 Nov',
              url: 'https://www.youtube.com/watch?v=8L4FqJ1Gzu4',
            },
            {
              label: '22 Nov',
              url: 'https://www.youtube.com/watch?v=ierqpf6JoMo',
            },
          ],
        },
        tierHighlightTitle: 'Ketentuan Khusus Small Choir Seri B',
        tierRules: [
          'Membawakan 2 lagu: (1) Lagu Wajib Hymne Pemuda GMIM (Do = F, iringan piano) dan (2) Lagu Bebas Rohani Kristen.',
          'Lama penampilan maksimal 15 menit terhitung sejak nada pertama dibunyikan (dihitung durasi lagu).',
          'Bobot penilaian Seri B: 60% Lagu Wajib dan 40% Lagu Bebas Rohani.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 3.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },

  'big-choir': {
    officialName: 'Paduan Suara — Big Choir',
    summary:
      'Paduan suara campuran (SATB) berjumlah 41–80 penyanyi ditambah 1 orang dirigen dan/atau pemusik di atas panggung.',
    mandatorySong: {
      title: 'Hymne Pemuda GMIM',
      composer: 'Ronald Pohan',
      key: 'Do = F (mutlak)',
      owner: 'Komisi Pelayanan Pemuda Sinode GMIM',
      note: 'Nada dasar bersifat mutlak dan diiringi dengan piano.',
    },
    registrationFees: CHOIR_FEES,
    sections: [
      {
        title: 'Ketentuan Khusus Big Choir',
        items: [
          'Paduan suara campuran (Sopran, Alto, Tenor, Bass).',
          'Jumlah penyanyi terdiri dari 41–80 orang; penampil di atas panggung adalah penyanyi ditambah 1 orang dirigen dan/atau pemusik.',
          'Seri S dan Seri A membawakan 3 lagu dengan lama penampilan maksimal 20 menit terhitung sejak nada pertama dibunyikan.',
          'Seri B membawakan 2 lagu (Lagu Wajib dan Lagu Bebas Rohani) dengan lama penampilan maksimal 15 menit.',
        ],
      },
      ...SHARED_CHOIR_ADMIN_SECTIONS,
    ],
    tiers: {
      S: {
        hostJemaat: 'GMIM Maranatha Paslaten',
        hostWilayah: 'Tomohon I',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Maranatha+Paslaten%2C+Tomohon+Timur%2C+Sulawesi+Utara',
        dates: 'Minggu, 22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg_maranathapaslaten',
            url: 'https://www.instagram.com/panlokfspg_maranathapaslaten/',
          },
          livestreams: [
            {
              label: '22 Nov (Seri S)',
              url: 'https://www.youtube.com/watch?v=T-te0hsF10M',
            },
          ],
        },
        tierHighlightTitle: 'Ketentuan Khusus Big Choir Seri S',
        tierRules: [
          'Membawakan 3 lagu: (1) Lagu Wajib Hymne Pemuda GMIM (Do = F, iringan piano), (2) karya komposisi komponis kelahiran tahun 1400–1750 (bukan aransemen), dan (3) Lagu Bebas Rohani Kristen.',
          'Sebagai seri teratas, wajib membawakan minimal 1 lagu secara a cappella.',
          'Lama penampilan maksimal 20 menit terhitung sejak nada pertama dibunyikan; bobot penilaian 40% Lagu Wajib, 30% Lagu Pilihan I, 30% Lagu Pilihan II.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 4.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 3.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
        ],
      },
      A: {
        hostJemaat: 'GMIM Nazaret Matani',
        hostWilayah: 'Tomohon I',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Nazaret+Matani%2C+Tomohon+Tengah%2C+Sulawesi+Utara',
        dates: 'Sabtu, 21 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg_nazaretmatani2026',
            url: 'https://www.instagram.com/panlokfspg_nazaretmatani2026/',
          },
          livestreams: [
            {
              label: 'YouTube @Rocksymedia (Streams)',
              url: 'https://www.youtube.com/@Rocksymedia/streams',
            },
          ],
        },
        tierHighlightTitle: 'Ketentuan Khusus Big Choir Seri A',
        tierRules: [
          'Membawakan 3 lagu: (1) Lagu Wajib Hymne Pemuda GMIM (Do = F, iringan piano), (2) wajib membawa 1 lagu Rohani dari komposer/arranger Indonesia, dan (3) Lagu Bebas Rohani Kristen.',
          'Lagu pilihan minimal 4 suara (SATB) dan dibawakan secara bebas (a cappella atau iringan).',
          'Ketiga lagu dibawakan bebas urutannya, lama penampilan maksimal 20 menit terhitung sejak nada pertama dibunyikan; bobot 40% / 30% / 30%.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 3.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
      B: {
        hostJemaat: 'GMIM Maranatha Paslaten',
        hostWilayah: 'Tomohon I',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Maranatha+Paslaten%2C+Tomohon+Timur%2C+Sulawesi+Utara',
        dates: 'Jumat, 20 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg_maranathapaslaten',
            url: 'https://www.instagram.com/panlokfspg_maranathapaslaten/',
          },
          livestreams: [
            {
              label: '21 Nov (Seri B)',
              url: 'https://www.youtube.com/watch?v=0yNwj84XNs0',
            },
          ],
        },
        tierHighlightTitle: 'Ketentuan Khusus Big Choir Seri B',
        tierRules: [
          'Membawakan 2 lagu: (1) Lagu Wajib Hymne Pemuda GMIM (Do = F, iringan piano) dan (2) Lagu Bebas Rohani Kristen.',
          'Lama penampilan maksimal 15 menit terhitung sejak nada pertama dibunyikan (dihitung durasi lagu).',
          'Bobot penilaian Seri B: 60% Lagu Wajib dan 40% Lagu Bebas Rohani.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 3.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },

  'equal-choir': {
    officialName: 'Paduan Suara — Equal Choir',
    summary:
      'Kategori khusus paduan suara sejenis (pria/laki-laki atau wanita/perempuan) berjumlah 20–40 penyanyi ditambah 1 orang dirigen dan/atau pemusik.',
    registrationFees: CHOIR_FEES,
    sections: [
      {
        title: 'Ketentuan Khusus & Repertoar Equal Choir',
        items: [
          'Kategori khusus hanya dapat diikuti oleh paduan suara sejenis pria/laki-laki (TTBB) atau wanita/perempuan (SSAA/SMA).',
          'Jumlah penyanyi terdiri dari 20–40 orang; penampil di atas panggung adalah penyanyi ditambah 1 orang dirigen dan/atau pemusik.',
          'Peserta membawakan 2 lagu: (1) Lagu Pilihan Bebas Rohani Terikat dari komposer/arranger Indonesia, dan (2) Lagu Pilihan Bebas Rohani Kristen.',
          'Kedua lagu harus dalam komposisi suara TTBB atau SSAA/SMA dan dapat dibawakan secara bebas (a cappella atau iringan) dengan urutan bebas.',
          'Lama penampilan maksimal 15 menit terhitung sejak nada pertama dibunyikan (dihitung durasi lagu).',
        ],
      },
      ...SHARED_CHOIR_ADMIN_SECTIONS,
    ],
    tiers: {
      Umum: {
        hostJemaat: 'GMIM Nazaret Matani',
        hostWilayah: 'Tomohon I',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Nazaret+Matani%2C+Tomohon+Tengah%2C+Sulawesi+Utara',
        dates: 'Minggu, 22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg_nazaretmatani2026',
            url: 'https://www.instagram.com/panlokfspg_nazaretmatani2026/',
          },
          livestreams: [
            {
              label: 'YouTube @Rocksymedia (Streams)',
              url: 'https://www.youtube.com/@Rocksymedia/streams',
            },
          ],
        },
        tierHighlightTitle: 'Ringkasan Repertoar Equal Choir',
        tierRules: [
          'Paduan suara sejenis (TTBB untuk pria atau SSAA/SMA untuk wanita) dengan 20–40 penyanyi + 1 dirigen/pemusik.',
          'Membawakan 2 lagu: Lagu Pilihan Bebas Rohani Terikat (komposer/arranger Indonesia) dan Lagu Pilihan Bebas Rohani Kristen.',
          'Urutan lagu bebas (a cappella atau iringan) dengan durasi maksimal 15 menit.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 2.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },

  'vocal-group': {
    officialName: 'Vocal Group',
    summary:
      'Kelompok vokal berjumlah 6–12 penyanyi dan 1–3 pengiring (Female, Male, atau Mix) yang membawakan 1 lagu wajib dan 1 lagu bebas gerejawi dengan aransemen orisinal.',
    registrationFees: [
      { label: 'Pendaftaran', amount: 'Rp 250.000 / tumpukan' },
      { label: 'Tanda Peserta', amount: 'Rp 5.000 / orang' },
      { label: 'Tanda Dirigen', amount: 'Rp 50.000' },
      { label: 'Tanda Official', amount: 'Rp 50.000 / orang' },
    ],
    sections: [
      {
        title: 'Ketentuan Umum & Keanggotaan',
        items: [
          'Peserta (penyanyi maupun pengiring) adalah warga GMIM yang terdaftar di SIT Pemuda GMIM dan wajib membawa dokumen negara (KTP / Akta Kelahiran) saat verifikasi.',
          'Semua verifikasi dilakukan melalui SIT Pemuda GMIM; pengiring wajib menggunakan ID card.',
          'Usia 31 tahun ke atas hanya diperbolehkan maksimal 2 orang (anggota Komisi Pemuda Jemaat tidak dihitung dalam batasan tersebut).',
          'Peserta, pelatih, juri, maupun panitia dilarang membuat keributan, mengonsumsi minuman keras, berkata kotor, atau mencaci maki di lokasi maupun media sosial (sanksi: diskualifikasi 1 kali pelaksanaan).',
          'Penilaian juri bersifat sementara sebelum hasil verifikasi KPPS GMIM; pelanggaran ketentuan dikenakan diskualifikasi, larangan ikut tahun berikutnya, serta penurunan ke seri terbawah.',
        ],
      },
      {
        title: 'Formasi, Repertoar & Partitur',
        items: [
          'Jumlah peserta 6–12 orang penyanyi dan 1–3 orang pengiring. Jika pengiring ikut bernyanyi, dihitung sekaligus sebagai penyanyi dan pengiring.',
          'Formasi dapat berupa Female Vocal Group (sejenis wanita), Male Vocal Group (sejenis pria), atau Mix Vocal Group (campuran).',
          'Membawakan 2 lagu: 1 Lagu Wajib dan 1 Lagu Bebas Gerejawi dengan aransemen bebas yang orisinal (bukan adaptasi karya yang sudah ada).',
          'Wajib memasukkan partitur (tulis manual/ketik notasi angka atau balok disertai chord tepat pada jatuhnya akor, meliputi Judul, Nada Dasar, Ciptaan, Birama, Intro, Bagian Awal–Akhir, Interlude, Pengulangan/Pengembangan, dan Coda) sebagai bukti orisinalitas dan dasar penilaian aransemen terbaik.',
          'Aransemen merujuk pada kolektivitas vokal ansambel (genre, harmoni, style, vocal colouring, iringan serasi, serta bingkai teologi musik gerejawi); hindari dominasi solo seperti penyanyi solo dengan backing vocal.',
        ],
      },
      {
        title: 'Teknis Panggung, Instrumen & Sound System',
        items: [
          'Pengiring maksimal 3 orang (boleh bergantian) dan diperbolehkan menggunakan lebih dari 3 jenis alat musik akustik.',
          'Panitia menyiapkan piano akustik/digital piano/keyboard; peserta boleh membawa piano/keyboard sendiri dan gitar akustik (nilon/string).',
          'Khusus gitar akustik wajib menggunakan microphone todong (dilarang menggunakan cable jack).',
          'Ukuran panggung minimal lebar 5 m × panjang 11 m (altar gereja atau panggung paten dalam ruangan); venue tidak dapat diganti.',
          'Sound system dilengkapi microphone sejenis sesuai kebutuhan (mic boleh dipegang atau dilepas), monitor speaker, speaker dalam & luar ruangan, serta sound control ditempatkan di depan dan disegel.',
          'Peserta diperkenankan menyanyikan kembali lagu yang sedang dibawakan apabila terjadi kesalahan teknis.',
        ],
      },
      {
        title: 'Kuota Seri & Aturan Promosi / Degradasi',
        items: [
          'Kuota peserta: Seri S = 25 peserta, Seri A1 = 35 peserta, Seri A = 60 peserta.',
          'Promosi: Seri B → Seri A (peringkat 1–20), Seri A → Seri A1 (peringkat 1–10), Seri A1 → Seri S (peringkat 1–5).',
          'Degradasi: Seri S → Seri A1 (peringkat 21–25), Seri A1 → Seri A (peringkat 26–35), Seri A → Seri B (peringkat 41–60).',
        ],
      },
    ],
    tiers: {
      S: {
        hostJemaat: 'GMIM Bukit Moria Rurukan Satu',
        hostWilayah: 'Tomohon V',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Bukit+Moria+Rurukan+Satu%2C+Tomohon+Timur%2C+Sulawesi+Utara',
        dates: 'Minggu, 22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg_bukitmoriarurukan1',
            url: 'https://www.instagram.com/panlokfspg_bukitmoriarurukan1/',
          },
          livestreams: [
            {
              label: 'YouTube @btproduction4465 (Streams)',
              url: 'https://www.youtube.com/@btproduction4465/streams',
            },
          ],
        },
        tierHighlightTitle: 'Ketentuan Khusus Vocal Group Seri S',
        tierRules: [
          'Kuota seri teratas: 25 peserta.',
          'Degradasi ke Seri A1 berlaku bagi peringkat 21–25.',
          'Membawakan 1 Lagu Wajib dan 1 Lagu Bebas Gerejawi dengan aransemen orisinal dan partitur resmi.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 3.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 2.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
        ],
      },
      A1: {
        hostJemaat: 'GMIM Bait-El Kamasi',
        hostWilayah: 'Tomohon Sentrum',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Bait-El+Kamasi%2C+Tomohon+Tengah%2C+Sulawesi+Utara',
        dates: 'Sabtu, 21 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg_baitelkamasi',
            url: 'https://www.instagram.com/panlokfspg_baitelkamasi/',
          },
        },
        tierHighlightTitle: 'Ketentuan Khusus Vocal Group Seri A1',
        tierRules: [
          'Kuota peserta: 35 peserta.',
          'Promosi ke Seri S: peringkat 1–5; degradasi ke Seri A: peringkat 26–35.',
          'Membawakan 1 Lagu Wajib dan 1 Lagu Bebas Gerejawi dengan aransemen orisinal dan partitur resmi.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 2.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
        ],
      },
      A: {
        hostJemaat: 'GMIM Anugrah Paslaten',
        hostWilayah: 'Tomohon I',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Anugrah+Paslaten%2C+Tomohon+Timur%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg2026.jap',
            url: 'https://www.instagram.com/panlokfspg2026.jap/',
          },
          livestreams: [
            {
              label: 'Livestream Seri A',
              url: 'https://www.youtube.com/watch?v=2EXcU7GMimU',
            },
          ],
        },
        tierHighlightTitle: 'Ketentuan Khusus Vocal Group Seri A',
        tierRules: [
          'Kuota peserta: 60 peserta.',
          'Promosi ke Seri A1: peringkat 1–10; degradasi ke Seri B: peringkat 41–60.',
          'Membawakan 1 Lagu Wajib dan 1 Lagu Bebas Gerejawi dengan aransemen orisinal dan partitur resmi.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 2.250.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.750.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.250.000 + Piagam + Medali + Trophy' },
        ],
      },
      B: {
        hostJemaat: 'GMIM Bukit Sion Rurukan',
        hostWilayah: 'Tomohon V',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Bukit+Sion+Rurukan%2C+Tomohon+Timur%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg.bukitsionrurukan',
            url: 'https://www.instagram.com/panlokfspg.bukitsionrurukan/',
          },
          livestreams: [
            {
              label: 'Part 1',
              url: 'https://www.youtube.com/watch?v=S-cxPMZ2eK0',
            },
            {
              label: 'Part 2',
              url: 'https://www.youtube.com/watch?v=e7pfLGu1_Xs',
            },
            {
              label: 'Part 3',
              url: 'https://www.youtube.com/watch?v=2lssgRbdj0Q',
            },
          ],
        },
        tierHighlightTitle: 'Ketentuan Khusus Vocal Group Seri B',
        tierRules: [
          'Terbuka bagi peserta Vocal Group Seri B.',
          'Promosi ke Seri A berlaku bagi peringkat 1–20.',
          'Membawakan 1 Lagu Wajib dan 1 Lagu Bebas Gerejawi dengan aransemen orisinal dan partitur resmi.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },

  ccpg: {
    officialName: 'Cerdas Cermat Pemuda GMIM (CCPG)',
    summary:
      'Lomba Cerdas Cermat Pemuda GMIM beregu (maks. 3 orang/regu, maks. 2 regu/jemaat) melalui 4 tahap: Penyisihan, Perempat Final, Semi Final, dan Final.',
    registrationFees: [
      { label: 'Pendaftaran', amount: 'Rp 150.000 / tumpukan' },
      { label: 'Tanda Peserta', amount: 'Rp 5.000 / orang' },
      { label: 'Tanda Official', amount: 'Rp 50.000 / orang' },
    ],
    sections: [
      {
        title: 'Ketentuan Umum & Bahan Soal',
        items: [
          'Setiap peserta wajib mengenakan tanda peserta; setiap regu maksimal terdiri dari 3 orang dan setiap jemaat dapat mengutus maksimal 2 regu.',
          'Menggunakan Alkitab terjemahan edisi tahun 2015 ke atas. Bahan tambahan untuk kedua seri adalah Sejarah Pemuda GMIM 2 periode terakhir.',
          'Setiap regu yang lolos ke Perempat Final, Semi Final, dan Final wajib menyiapkan 1 orang pengamat. Arbitrase dilibatkan bila diperlukan sebagai penentu solusi akhir.',
          'Jemaat yang masuk Seri A maka seluruh tim utusannya bertanding di Seri A. Tim Seri A yang tidak masuk 18 besar terdegradasi ke Seri B (mengikuti aturan degradasi CCPG 2025).',
        ],
      },
      {
        title: 'Tahapan Perlombaan (4 Babak)',
        items: [
          'Babak Penyisihan: tes online (perangkat HP tanggung jawab peserta; jika lokasi tidak mendukung dilakukan tertulis dengan ballpoint hitam tanpa coretan/tipe-x). Diambil 27 regu terbaik (atau 18 regu bila peserta ≤27; atau langsung 9 regu ke semifinal bila peserta ≤18). Diberikan waktu 15 menit (1 kali) bagi perwakilan regu untuk mengoreksi hasil pemeriksaan.',
          'Babak Perempat Final: diikuti 27 regu terbaik (penempatan lewat cabut undi, tanpa pemisahan regu dari jemaat sama) dengan soal lisan rebutan.',
          'Babak Semi Final: diikuti 9 regu pemenang putaran Perempat Final (cabut undi, tanpa pemisahan jemaat sama) dengan soal lisan rebutan.',
          'Babak Final: diikuti 3 regu pemenang putaran Semi Final dengan format soal Wajib Jawab dan Rebutan (penempatan mengikuti pola hasil semifinal).',
        ],
      },
      {
        title: 'Teknis Menjawab, Waktu & Bel Timer',
        items: [
          'Wajib Jawab: hanya dijawab oleh Juru Bicara; apabila salah/kurang tepat/habis waktu, soal dilemparkan setelah bunyi timer. Perbaikan jawaban tidak dinilai.',
          'Rebutan: peserta memperebutkan kesempatan menjawab setelah kata pertama pertanyaan dibacakan juri; semua anggota regu berhak menjawab (tetapi satu jawaban harus diselesaikan oleh satu orang yang sama).',
          'Batas waktu: 5 detik untuk mengeluarkan kata pertama jawaban (pengulangan soal tidak dihitung sebagai jawaban dan waktu tetap berjalan) serta batas jeda 5 detik (dianggap selesai jika terhenti 5 detik).',
          'Bel timer berbunyi pada detik ke-6 sebagai tanda waktu habis; jawaban yang bertepatan dengan bunyi bel dianggap tidak menyampaikan jawaban.',
        ],
      },
      {
        title: 'Sistem Poin, Penalti & Protes',
        items: [
          'Wajib Jawab: benar +100, salah/kurang tepat 0 (tanpa pengurangan). Lemparan Wajib Jawab: benar +75, salah/kurang tepat -50.',
          'Rebutan: benar +100, salah/kurang tepat -100. Jika pada soal rebutan jawaban dilanjutkan/dibantu anggota regu lain, langsung dikenakan -100 meski benar.',
          'Pelanggaran teknis (-50 pada Wajib Jawab / -100 pada Rebutan): menjawab sebelum ditunjuk juri, menekan bel saat regu lain menjawab, menekan bel saat soal wajib jawab dibacakan (-50), atau dijawab bukan oleh juru bicara pada sesi wajib jawab (jawaban tidak dinilai).',
          'Protes hanya boleh diajukan melalui Pengamat dengan sopan. Protes langsung oleh peserta dikenakan pengurangan nilai -500 dan protes diabaikan.',
          'Tidak ada toleransi keterlambatan (kecuali kelalaian panitia); peserta terlambat setelah panggilan terakhir hanya mengikuti sisa soal pada putaran tersebut. Soal yang tidak sesuai referensi dapat diganti soal cadangan.',
        ],
      },
    ],
    tiers: {
      A: {
        hostJemaat: 'GMIM Kakaskasen Bait-El',
        hostWilayah: 'Kakaskasen',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Kakaskasen+Bait-El%2C+Tomohon+Utara%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg.ccpg2026',
            url: 'https://www.instagram.com/panlokfspg.ccpg2026/',
          },
        },
        tierHighlightTitle: 'Ketentuan Khusus CCPG Seri A',
        tierRules: [
          'Bahan Alkitab: Kitab Wahyu + Sejarah Pemuda GMIM 2 periode terakhir.',
          'Seri A tidak menggunakan bank soal (peserta hanya menerima nama kitab).',
          'Semua tim dari jemaat Seri A masuk Seri A; tim yang tidak menembus 18 besar akan terdegradasi ke Seri B.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 1.750.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.250.000 + Piagam + Medali + Trophy' },
        ],
      },
      B: {
        hostJemaat: 'GMIM Kakaskasen Bait-El',
        hostWilayah: 'Kakaskasen',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Kakaskasen+Bait-El%2C+Tomohon+Utara%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg.ccpg2026',
            url: 'https://www.instagram.com/panlokfspg.ccpg2026/',
          },
        },
        tierHighlightTitle: 'Ketentuan Khusus CCPG Seri B',
        tierRules: [
          'Bahan Alkitab: Kitab Maleakhi + Sejarah Pemuda GMIM 2 periode terakhir.',
          'Komposisi soal Seri B: 40% berasal dari Bank Soal dan 60% di luar Bank Soal.',
          'Terbuka untuk seluruh regu Seri B dengan maksimal 2 regu per jemaat (maks. 3 orang per regu).',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.250.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },

  'band-rohani': {
    officialName: 'Band Rohani',
    summary:
      'Festival Band Rohani Pemuda GMIM beranggotakan 3–8 orang dengan durasi panggung 20 menit (termasuk cek sound dan set alat tambahan).',
    registrationFees: [
      { label: 'Pendaftaran', amount: 'Rp 250.000 / tumpukan' },
      { label: 'Tanda Peserta', amount: 'Rp 5.000 / orang' },
      { label: 'Tanda Official', amount: 'Rp 50.000 / orang' },
    ],
    sections: [
      {
        title: 'Ketentuan Peserta & Administrasi',
        items: [
          'Peserta adalah warga GMIM anggota jemaat pengutus; seluruh verifikasi dilakukan melalui SIT Pemuda GMIM dengan membawa dokumen negara (KTP / Akta Kelahiran) sebagai bukti pendukung.',
          'Peserta berusia 17–30 tahun (dapat menyertakan 1 remaja <17 tahun atau 1 peserta sesuai kriteria pengecualian; anggota Komisi Pemuda dapat ikut tanpa batasan).',
          'Jumlah personil minimal 3 orang dan maksimal 8 orang; juri berjumlah 3 orang (ditentukan KPPSG).',
          'Berkas, profil, dan technical riders dimasukkan 1 minggu sebelum kegiatan FSPG dimulai.',
          'Dilarang mengonsumsi rokok, miras, atau obat terlarang di area festival serta dilarang mengucapkan ujaran kebencian, menghasut, atau berbau SARA.',
        ],
      },
      {
        title: 'Teknis Penampilan, Panggung & Waktu',
        items: [
          'Durasi naik panggung maksimal 20 menit sudah termasuk cek sound dan set alat tambahan. Overtime tetap dilanjutkan sampai selesai dengan pemotongan nilai 15% dari total nilai.',
          'Panggilan tampil sebanyak 3 kali; yang belum tampil hingga panggilan ke-3 dipindahkan ke urutan terakhir hari yang sama dengan pemotongan nilai 10%.',
          'Tidak ada pembatasan genre musik selama relevan dengan musik gereja. Alat musik standar disediakan panitia (drum, bass + amp, gitar + 2 amp, keyboard + amp, mic vokal & backing, 4 monitor, timer LCD); alat tambahan disiapkan peserta.',
          'Panggung berukuran 6 × 8 m (tinggi minimal 1,5 m) dengan sound system minimal 5.000 watt, lighting memadai, area backstage <50 m, dan area FOH/juri terintegrasi.',
        ],
      },
      {
        title: 'Kriteria Penilaian, The Best Player & Degradasi',
        items: [
          '5 Kriteria Penilaian: Performance (ekspresi visual, interaksi tim, komunikasi penonton, ekspresi musikal), Skill (pemahaman struktur, teknik bermain, setting/produksi sound, konteks musik), Harmonisasi, Aransemen, dan Interpretasi.',
          'Penilaian diumumkan 10 besar; Juara 1–3 memperoleh hadiah, serta penghargaan khusus The Best Player untuk kategori Vocal, Guitar, Bass, Keyboard, dan Drum.',
          'Grup band dengan personil sama yang telah menjuarai Juara 1 selama 3 tahun berturut-turut tidak diperkenankan tampil kembali (jemaat tetap bisa mengutus personil berbeda).',
          'Jika tidak berpartisipasi pada FSPG berjalan, secara otomatis terdegradasi dan diganti sesuai peringkat.',
        ],
      },
    ],
    tiers: {
      A: {
        hostJemaat: 'GMIM Eben Haezer Kaaten',
        hostWilayah: 'Tomohon I',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Eben+Haezer+Kaaten%2C+Tomohon+Tengah%2C+Sulawesi+Utara',
        dates: 'Sabtu–Minggu, 21–22 November 2026',
        time: '09.00 WITA – selesai',
        tierHighlightTitle: 'Ketentuan Khusus Band Rohani Seri A',
        tierRules: [
          'Lagu wajib khusus Seri A: pilihan lagu dari album HOPE Pemuda GMIM.',
          'Waktu tampil maksimal 20 menit termasuk cek sound & set alat tambahan (overtime -15%).',
          'Penilaian mencakup 10 Besar, Juara 1–3, serta The Best Player (Vocal, Guitar, Bass, Keyboard, Drum).',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
      B: {
        hostJemaat: 'GMIM Eben Haezer Kaaten',
        hostWilayah: 'Tomohon I',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Eben+Haezer+Kaaten%2C+Tomohon+Tengah%2C+Sulawesi+Utara',
        dates: 'Sabtu–Minggu, 21–22 November 2026',
        time: '09.00 WITA – selesai',
        tierHighlightTitle: 'Ketentuan Khusus Band Rohani Seri B',
        tierRules: [
          'Lagu wajib khusus Seri B (pilih salah satu): Obor Pembangunan (Pemuda GMIM, mengacu Buku KLIK) atau Hymne Pemuda (komposer Ronald Pohan).',
          'Waktu tampil maksimal 20 menit termasuk cek sound & set alat tambahan (overtime -15%).',
          'Penilaian mencakup 10 Besar, Juara 1–3, serta The Best Player (Vocal, Guitar, Bass, Keyboard, Drum).',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 1.750.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },

  'teater-rohani': {
    officialName: 'Teater Rohani',
    summary:
      'Pementasan drama rohani Pemuda GMIM (1 kelompok per jemaat) dengan durasi maksimal 90 menit termasuk pasang-bongkar properti di Tomohon Anugrah Hall.',
    registrationFees: [
      { label: 'Pendaftaran', amount: 'Rp 350.000 / tumpukan' },
      { label: 'Tanda Peserta', amount: 'Rp 5.000 / orang' },
      { label: 'Tanda Official', amount: 'Rp 50.000 / orang' },
    ],
    sections: [
      {
        title: 'Peserta, Naskah & Administrasi',
        items: [
          'Peserta dan official tim adalah anggota Pemuda GMIM yang terdaftar di jemaat pengutus dan wajib membawa dokumen negara (KTP / Akta Kelahiran) pada saat verifikasi sebelum naik panggung.',
          'Setiap jemaat mengutus 1 kelompok/tim (peserta dan official); BPMJ tidak diperbolehkan mewakili 2 atau lebih kelompok teater.',
          'Wajib menyiapkan fotokopi naskah sebanyak 4 rangkap dalam map disertai lembar sinopsis naskah dan dasar/refleksi Teologi Alkitabnya, serta daftar pemain, sutradara, penata lampu, dan penata artistik.',
          'Naskah mencerminkan nuansa teologis, pendidikan, sosial, atau budaya tanpa mengandung unsur politik, SARA, maupun sadisme.',
          'Peserta wajib melakukan observasi/pengecekan panggung, sound, dan lighting sehari sebelum pelaksanaan, serta tidak menggunakan elemen api berisiko (jika terjadi insiden, grup didiskualifikasi).',
        ],
      },
      {
        title: 'Pementasan, Durasi & Teknis Panggung',
        items: [
          'Setiap kelompok tampil 1 kali dengan durasi maksimal 90 menit termasuk pasang-main-bongkar properti yang dikontrol oleh Inspektur Pertandingan (IP) dengan timer.',
          'Jika melebihi batas waktu, pementasan tetap dilanjutkan hingga selesai dengan pemotongan 1 poin dari total nilai 3 juri oleh IP.',
          'Apabila terjadi pemadaman listrik saat pementasan, official berkoordinasi dengan panitia/IP/konsultan untuk memilih melanjutkan dari adegan terakhir atau tampil ulang di urutan akhir dengan timer dari awal.',
          'Panggilan tampil sebanyak 3 kali sesuai nomor urut; keterlambatan setelah panggilan ke-3 dipindahkan ke urutan paling belakang dengan pengurangan poin (atau diskualifikasi sesuai keputusan teknis).',
          'Panggung dalam ruangan berukuran standar 6 × 8 m (atau minimal 8 × 8 m menyesuaikan gedung), lantai dan dinding triplek tebal berwarna hitam, tanpa karpet, tanpa plafon, tanpa layar buka-tutup, menggunakan rigging, serta dilengkapi lighting, sound system, AC, dan tenaga medis.',
        ],
      },
      {
        title: 'Kriteria Penilaian, Penghargaan & Sanksi',
        items: [
          'Kriteria penilaian: Landasan Teologi Alkitab, Naskah (kesesuaian tema, bobot isi, ide kreatif), Penyajian (kreativitas, harmonisasi, unity, kewajaran/keserasian), Keaktoran/Pemeranan (penghayatan, teknik vokal, artikulasi, gerak tubuh), serta Penata Artistik (lighting, rias & busana, panggung, optimalisasi properti, musik ilustrasi).',
          'Penghargaan khusus diberikan bagi Penyaji 1–3, Aktor & Aktris Terbaik, Pembantu Aktor & Aktris Terbaik, Sutradara Terbaik, Naskah Terbaik, Penata Artistik Terbaik, dan Penata Musik Terbaik.',
          'Peserta, juri, dan panitia dilarang merokok, mabuk, atau membuat keonaran di ruangan pementasan. Pelanggaran ketentuan dikenakan sanksi DISKUALIFIKASI.',
          'Peserta yang tidak berpartisipasi pada FSPG berjalan secara otomatis terdegradasi dan diganti sesuai peringkat.',
        ],
      },
    ],
    tiers: {
      A: {
        hostJemaat: 'Panitia Pelaksana FSPG 2026',
        hostWilayah: 'Tomohon I',
        location: 'Tomohon Anugrah Hall',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Tomohon+Anugerah+Hall%2C+Paslaten+Satu%2C+Tomohon+Timur%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        tierHighlightTitle: 'Ketentuan Khusus Teater Rohani Seri A',
        tierRules: [
          'Diikuti oleh jemaat peserta Teater Rohani Seri A (10 jemaat terdaftar dalam Buku Panduan FSPG 2026).',
          'Durasi pementasan maksimal 90 menit (termasuk pasang-bongkar properti) di Tomohon Anugrah Hall.',
          'Wajib menyerahkan 4 rangkap naskah lengkap beserta sinopsis dan dasar/refleksi Teologi Alkitab.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 3.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
      B: {
        hostJemaat: 'Panitia Pelaksana FSPG 2026',
        hostWilayah: 'Tomohon I',
        location: 'Tomohon Anugrah Hall',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Tomohon+Anugerah+Hall%2C+Paslaten+Satu%2C+Tomohon+Timur%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        tierHighlightTitle: 'Ketentuan Khusus Teater Rohani Seri B',
        tierRules: [
          'Terbuka bagi seluruh kelompok Teater Rohani Seri B (1 tim per jemaat).',
          'Durasi pementasan maksimal 90 menit (termasuk pasang-bongkar properti) di Tomohon Anugrah Hall.',
          'Wajib menyerahkan 4 rangkap naskah lengkap beserta sinopsis dan dasar/refleksi Teologi Alkitab.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },

  'tarian-kreatif': {
    officialName: 'Tarian Rohani (Tarian Kreatif)',
    summary:
      'Tarian kreatif rohani tanpa alat (tangan kosong) berjumlah 4–6 penari per tim (maks. 2 tim per jemaat) pada panggung 6 × 8 meter.',
    registrationFees: [
      { label: 'Pendaftaran', amount: 'Rp 150.000 / tumpukan' },
      { label: 'Tanda Peserta', amount: 'Rp 5.000 / orang' },
      { label: 'Tanda Official', amount: 'Rp 50.000 / orang' },
    ],
    sections: [
      {
        title: 'Aturan Dasar, Formasi & Musik',
        items: [
          'Jenis tarian adalah tarian kreatif rohani tanpa menggunakan alat (tangan kosong). Yang tergolong alat: benda di luar seragam & aksesoris, benda yang digunakan dengan tangan, benda tambahan pada seragam dengan tinggi >2 cm, serta benda yang sengaja dilepas/dipindahkan.',
          'Setiap tarian wajib mengandung salah satu unsur: Pujian, Penyembahan, Ucapan Syukur, atau Pengakuan Dosa.',
          'Jumlah penari 4–6 orang per tim; setiap jemaat dapat mengutus maksimal 2 tim dengan komposisi bebas (putra, putri, atau campuran).',
          'Setiap kelompok wajib memasukkan sinopsis tarian sebanyak 3 rangkap.',
          'Musik pengiring disiapkan peserta dalam format CD, Flash Disk / USB Drive, atau melalui kabel jack 3,5 mm.',
          'Ukuran panggung 6 × 8 meter; panggilan naik panggung sebanyak 3 kali (masing-masing 15 detik). Jika terjadi gangguan sound system atau listrik padam, penampilan diulang dari awal tanpa pengurangan poin.',
        ],
      },
      {
        title: 'Koreografi & Tata Kostum',
        items: [
          'Pada tim campuran (laki-laki dan perempuan), penari dilarang bersentuhan secara fisik.',
          'Dilarang menampilkan gerakan erotis/tidak sopan, menaiki badan penari lain, maupun gerakan akrobatik dan berbahaya.',
          'Kostum wajib rapi dan sopan: perempuan memakai kulot (celana panjang halus serasi dengan kostum), laki-laki memakai kaos dalam. Dilarang memakai pakaian transparan, terlalu pendek, ketat, terbuka di bagian leher/dada (gunakan manset sebagai dalaman bila perlu), serta dilarang memakai manset sebagai kostum utama.',
          'Kategori seragam mencakup kostum tarian, celana, ikat pinggang, sepatu, serta kaus kaki/stocking. Rambut laki-laki digunting rapi dan rambut perempuan diikat.',
        ],
      },
      {
        title: 'Kriteria Penilaian & Sanksi',
        items: [
          'Aspek penilaian: Penggarapan (kreativitas koreografi/formasi/gerakan, penguasaan lagu, penguasaan panggung), Penghayatan/Penjiwaan (ekspresi & power), Kekompakan/Keserasian, Kesopanan, dan Kostum.',
          'Terlambat naik panggung: dipindahkan ke urutan paling akhir dan dikurangi 1 poin dari total nilai.',
          'Telapak kaki keluar batas panggung: dikurangi 0,25 poin (akumulasi maksimal pengurangan 1 poin).',
          'Menggunakan properti/alat: dikurangi 10 poin dari total nilai. Melebihi batas waktu tampil: tarian tetap dilanjutkan dengan pengurangan 1,0 poin.',
          'Kostum/gerakan vulgar atau tidak pantas secara rohani dikenakan pengurangan nilai hingga diskualifikasi. Menggunakan tarian orang lain tanpa izin (dengan bukti yang dapat dipertanggungjawabkan) langsung didiskualifikasi.',
        ],
      },
    ],
    tiers: {
      A: {
        hostJemaat: 'GMIM Elim Suluan',
        hostWilayah: 'Tomohon V',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Elim+Suluan%2C+Tombulu%2C+Minahasa%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspgtariankreatif2026',
            url: 'https://www.instagram.com/panlokfspgtariankreatif2026/',
          },
        },
        tierHighlightTitle: 'Ketentuan Khusus Tarian Kreatif Seri A',
        tierRules: [
          'Menggunakan bahan lagu resmi yang telah ditentukan panitia: (SERI A) Tarian Kreatif Rohani - Bahan Lagu.mp3.',
          'Durasi waktu tampil untuk Seri A adalah 7 menit.',
          'Wajib memasukkan 3 rangkap sinopsis tarian dan mematuhi ketentuan tangan kosong (tanpa properti).',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.250.000 + Piagam + Medali + Trophy' },
        ],
      },
      B: {
        hostJemaat: 'GMIM Elim Suluan',
        hostWilayah: 'Tomohon V',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Elim+Suluan%2C+Tombulu%2C+Minahasa%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspgtariankreatif2026',
            url: 'https://www.instagram.com/panlokfspgtariankreatif2026/',
          },
        },
        tierHighlightTitle: 'Ketentuan Khusus Tarian Kreatif Seri B',
        tierRules: [
          'Membawakan Lagu Bebas Rohani Kristen yang disiapkan peserta (CD / Flash Disk / USB Drive / kabel jack 3,5 mm).',
          'Durasi waktu tampil untuk Seri B adalah 6 menit.',
          'Wajib memasukkan 3 rangkap sinopsis tarian dan mematuhi ketentuan tangan kosong (tanpa properti).',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.250.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },

  rebana: {
    officialName: 'Rebana & Banners',
    summary:
      'Lomba tari rohani menggunakan alat Rebana (dan panduan terpadu Rebana & Banners) dengan 3–5 penari per tim menggunakan lagu yang disediakan panitia.',
    registrationFees: [
      { label: 'Pendaftaran', amount: 'Rp 150.000 / tumpukan' },
      { label: 'Tanda Peserta', amount: 'Rp 5.000 / orang' },
      { label: 'Tanda Official', amount: 'Rp 50.000 / orang' },
    ],
    sections: [
      {
        title: 'Ketentuan Peserta, Lagu & Sinopsis',
        items: [
          'Setiap peserta hanya boleh terdaftar pada satu tim; setiap jemaat boleh mengutus lebih dari 1 tim.',
          'Jumlah anggota setiap tim terdiri dari 3–5 orang.',
          'Lagu disediakan oleh panitia (Rebana dan Banners - Bahan Lagu.mp3); saat tim tampil, audioman wajib didampingi 1 orang official peserta.',
          'Peserta dapat melepas alat Rebana/Banners dalam koreografi maksimal 2×16 hitungan (sudah termasuk flashmob atau memegang alat lain selain Rebana/Banners).',
          'Wajib memasukkan 3 rangkap sinopsis yang memuat: Cover (Nama Tim & Jemaat), Data Anggota Tim, serta Nama-nama gerakan lengkap dengan hitungan, dasar firman, dan formasi gerakan.',
          'Ukuran panggung 8 × 10 meter atau 6 × 8 meter menyesuaikan kondisi gereja/aula; panggilan tampil 3 kali (masing-masing 15 detik). Gangguan sound system atau listrik padam diulang dari awal tanpa pengurangan poin.',
        ],
      },
      {
        title: 'Koreografi & Tata Kostum',
        items: [
          'Laki-laki boleh menari Rebana dan perempuan boleh menari Banners dengan kostum tetap mengikuti gender masing-masing.',
          'Pada tim campuran, penari laki-laki dan perempuan dilarang bersentuhan secara fisik.',
          'Dilarang menggunakan gerakan erotis/tidak sopan, menaiki badan penari lain, atau gerakan akrobatik dan berbahaya.',
          'Kostum rapi & sopan: perempuan memakai kulot (bukan legging), laki-laki memakai kaos dalam; dilarang pakaian transparan, terlalu pendek (batas 1 jengkal di atas mata kaki), ketat, terbuka di leher/dada, atau memakai manset sebagai kostum utama.',
          'Rambut laki-laki digunting rapi dan rambut perempuan diikat agar tidak mengganggu fokus menari.',
        ],
      },
      {
        title: 'Kriteria Penilaian, Penalti Alat & Sanksi',
        items: [
          '10 Kriteria Penilaian: Teknik Dasar, Kekompakan, Power, Kreativitas, Tingkat Kesulitan, Ekspresi, Kesempurnaan Gaya, Penguasaan Lagu, Penguasaan Panggung, dan Kostum.',
          'Penalti peralatan: setiap alat jatuh (-25 poin); aksesoris/atribut/pita/bendera/hiasan kepala/gerincing jatuh (-15 poin); selaput rebana pecah, rebana patah/terbelah, bendera lepas dari tiang atau terinjak/diinjak (-25 poin).',
          'Terlambat naik panggung: dipindahkan ke urutan terakhir dan dikurangi 1 poin dari total nilai.',
          'Kostum/gerakan vulgar dikenakan pengurangan nilai hingga diskualifikasi; penggunaan tarian orang lain tanpa izin (disertai bukti sah) dikenakan diskualifikasi.',
        ],
      },
    ],
    tiers: {
      Umum: {
        hostJemaat: 'GMIM Kuranga Talete II',
        hostWilayah: 'Tomohon Sentrum',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Kuranga+Talete+Dua%2C+Tomohon+Tengah%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspgrebana2026',
            url: 'https://www.instagram.com/panlokfspgrebana2026/',
          },
          livestreams: [
            {
              label: '20 Nov',
              url: 'https://www.youtube.com/watch?v=rEmmMC968WA',
            },
            {
              label: '21 Nov',
              url: 'https://www.youtube.com/watch?v=VRc1bl-4HJc',
            },
          ],
        },
        tierHighlightTitle: 'Ringkasan Ketentuan Lomba Rebana',
        tierRules: [
          'Mengacu pada panduan resmi Rebana & Banners FSPG 2026: 3–5 penari/tim, lagu disediakan panitia (Rebana dan Banners - Bahan Lagu.mp3).',
          'Pelepasan alat dalam koreografi maksimal 2×16 hitungan; penalti alat jatuh/rusak (-25) dan aksesoris jatuh (-15).',
          'Wajib menyerahkan 3 rangkap sinopsis lengkap beserta hitungan gerakan, dasar firman, dan formasi.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },

  banners: {
    officialName: 'Tarian Banners (Rebana & Banners)',
    summary:
      'Lomba tari rohani menggunakan alat Banners (mengacu pada panduan terpadu Rebana & Banners FSPG 2026) dengan 3–5 penari per tim menggunakan lagu yang disediakan panitia.',
    registrationFees: [
      { label: 'Pendaftaran', amount: 'Rp 150.000 / tumpukan' },
      { label: 'Tanda Peserta', amount: 'Rp 5.000 / orang' },
      { label: 'Tanda Official', amount: 'Rp 50.000 / orang' },
    ],
    sections: [
      {
        title: 'Ketentuan Peserta, Lagu & Sinopsis',
        items: [
          'Setiap peserta hanya boleh terdaftar pada satu tim; setiap jemaat boleh mengutus lebih dari 1 tim.',
          'Jumlah anggota setiap tim terdiri dari 3–5 orang.',
          'Lagu disediakan oleh panitia (Rebana dan Banners - Bahan Lagu.mp3); saat tim tampil, audioman wajib didampingi 1 orang official peserta.',
          'Peserta dapat melepas alat Banners dalam koreografi maksimal 2×16 hitungan (sudah termasuk flashmob atau memegang alat lain selain Rebana/Banners).',
          'Wajib memasukkan 3 rangkap sinopsis yang memuat: Cover (Nama Tim & Jemaat), Data Anggota Tim, serta Nama-nama gerakan lengkap dengan hitungan, dasar firman, dan formasi gerakan.',
          'Ukuran panggung 8 × 10 meter atau 6 × 8 meter menyesuaikan kondisi gereja/aula; panggilan tampil 3 kali (masing-masing 15 detik). Gangguan sound system atau listrik padam diulang dari awal tanpa pengurangan poin.',
        ],
      },
      {
        title: 'Koreografi & Tata Kostum',
        items: [
          'Perempuan boleh menari Banners dan laki-laki boleh menari Rebana dengan kostum tetap mengikuti gender masing-masing.',
          'Pada tim campuran, penari laki-laki dan perempuan dilarang bersentuhan secara fisik.',
          'Dilarang menggunakan gerakan erotis/tidak sopan, menaiki badan penari lain, atau gerakan akrobatik dan berbahaya.',
          'Kostum rapi & sopan: perempuan memakai kulot (bukan legging), laki-laki memakai kaos dalam; dilarang pakaian transparan, terlalu pendek (batas 1 jengkal di atas mata kaki), ketat, terbuka di leher/dada, atau memakai manset sebagai kostum utama.',
          'Rambut laki-laki digunting rapi dan rambut perempuan diikat agar tidak mengganggu fokus menari.',
        ],
      },
      {
        title: 'Kriteria Penilaian, Penalti Alat & Sanksi',
        items: [
          '10 Kriteria Penilaian: Teknik Dasar, Kekompakan, Power, Kreativitas, Tingkat Kesulitan, Ekspresi, Kesempurnaan Gaya, Penguasaan Lagu, Penguasaan Panggung, dan Kostum.',
          'Penalti peralatan: setiap alat jatuh (-25 poin); aksesoris/atribut/pita/bendera/hiasan kepala/gerincing jatuh (-15 poin); bendera terlepas dari tiang atau bendera terinjak/diinjak (-25 poin).',
          'Terlambat naik panggung: dipindahkan ke urutan terakhir dan dikurangi 1 poin dari total nilai.',
          'Kostum/gerakan vulgar dikenakan pengurangan nilai hingga diskualifikasi; penggunaan tarian orang lain tanpa izin (disertai bukti sah) dikenakan diskualifikasi.',
        ],
      },
    ],
    tiers: {
      Umum: {
        hostJemaat: 'GMIM Kuranga Talete II',
        hostWilayah: 'Tomohon Sentrum',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Kuranga+Talete+Dua%2C+Tomohon+Tengah%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        tierHighlightTitle: 'Ringkasan Ketentuan Lomba Banners',
        tierRules: [
          'Mengacu pada panduan resmi Rebana & Banners FSPG 2026: 3–5 penari/tim, lagu disediakan panitia (Rebana dan Banners - Bahan Lagu.mp3).',
          'Pelepasan alat dalam koreografi maksimal 2×16 hitungan; penalti alat jatuh/bendera lepas atau terinjak (-25) dan aksesoris jatuh (-15).',
          'Wajib menyerahkan 3 rangkap sinopsis lengkap beserta hitungan gerakan, dasar firman, dan formasi.',
        ],
        prizes: [
          { rank: 'Juara 1', reward: 'Rp 2.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 2', reward: 'Rp 1.500.000 + Piagam + Medali + Trophy' },
          { rank: 'Juara 3', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },

  'youth-singer': {
    officialName: 'Youth Singer (Bintang Vokalia)',
    summary:
      'Lomba menyanyi solo Pemuda GMIM kategori Putra dan Putri dengan babak penyisihan a cappella (10 Besar) menuju babak final.',
    mandatorySong: {
      title: 'Hymne Pemuda GMIM',
      composer: 'Ronald Pohan',
      owner: 'Komisi Pelayanan Pemuda Sinode GMIM',
      note: 'Pada babak penyisihan dibawakan tanpa iringan alat musik (a cappella) dengan waktu tampil 5 menit.',
    },
    registrationFees: [
      { label: 'Pendaftaran', amount: 'Rp 150.000 / tumpukan' },
      { label: 'Tanda Peserta', amount: 'Rp 5.000 / orang' },
      { label: 'Tanda Official', amount: 'Rp 50.000 / orang' },
    ],
    sections: [
      {
        title: 'Sistem Perlombaan & Alur Babak',
        items: [
          'Terbagi menjadi dua kategori: Bintang Vokalia Putra dan Bintang Vokalia Putri.',
          'Babak Penyisihan: setiap peserta menyanyikan 1 lagu wajib yaitu Hymne Pemuda GMIM (komposer Ronald Pohan) tanpa iringan alat musik, dengan durasi waktu tampil 5 menit.',
          'Pengumuman nilai babak penyisihan dilakukan setiap 24 peserta yang tampil untuk menjaring 10 Besar Putra dan 10 Besar Putri.',
          'Babak Final: peserta 10 besar membawakan 1 lagu bebas rohani dengan menggunakan alat pengiring elektronik yang disiapkan panitia, atau peserta diperbolehkan membawa alat pengiring sendiri.',
        ],
      },
    ],
    tiers: {
      Umum: {
        hostJemaat: 'GMIM Elohim Kolongan Satu',
        hostWilayah: 'Tomohon I',
        location: 'Gedung Gereja',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=GMIM+Elohim+Kolongan+Satu%2C+Tomohon+Tengah%2C+Sulawesi+Utara',
        dates: 'Jumat–Minggu, 20–22 November 2026',
        time: '09.00 WITA – selesai',
        links: {
          instagram: {
            label: '@panlokfspg_elohimkolongansatu',
            url: 'https://www.instagram.com/panlokfspg_elohimkolongansatu/',
          },
        },
        tierHighlightTitle: 'Ketentuan Khusus Youth Singer (Putra & Putri)',
        tierRules: [
          'Babak Penyisihan: membawakan lagu wajib Hymne Pemuda GMIM (Ronald Pohan) tanpa iringan alat musik, waktu tampil 5 menit, untuk menjaring 10 Besar Putra dan 10 Besar Putri.',
          'Nilai diumumkan berkala setiap 24 peserta yang tampil.',
          'Babak Final: membawakan 1 lagu bebas rohani dengan alat pengiring elektronik panitia atau alat pengiring sendiri.',
        ],
        prizes: [
          { rank: 'Putra · Juara 1', reward: 'Rp 1.250.000 + Piagam + Medali + Trophy' },
          { rank: 'Putra · Juara 2', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Putra · Juara 3', reward: 'Rp 750.000 + Piagam + Medali + Trophy' },
          { rank: 'Putri · Juara 1', reward: 'Rp 1.250.000 + Piagam + Medali + Trophy' },
          { rank: 'Putri · Juara 2', reward: 'Rp 1.000.000 + Piagam + Medali + Trophy' },
          { rank: 'Putri · Juara 3', reward: 'Rp 750.000 + Piagam + Medali + Trophy' },
        ],
      },
    },
  },
};

export function getPanduanForCompetition(
  year: number,
  categorySlug: CategorySlug,
  tierCode: TierCode
): {
  category: CategoryPanduan;
  tier: TierOfficialMeta | undefined;
  generalRules: PanduanSectionBlock;
  driveUrl: string;
} | null {
  if (year !== 2026) return null;
  const category = PANDUAN_2026[categorySlug];
  if (!category) return null;
  return {
    category,
    tier: category.tiers[tierCode],
    generalRules: GENERAL_RULES_2026,
    driveUrl: BUKU_PANDUAN_DRIVE_URL_2026,
  };
}

/**
 * Resolves the display label for competition venue location.
 * If the place matches the host congregation (or is omitted), returns "Gedung Gereja".
 */
export function resolveVenueLocation(
  location?: string | null,
  hostJemaat?: string | null
): string {
  const trimmedLocation = location?.trim();
  const trimmedHost = hostJemaat?.trim();
  if (!trimmedLocation) return 'Gedung Gereja';
  if (trimmedHost && trimmedLocation.toLowerCase() === trimmedHost.toLowerCase()) {
    return 'Gedung Gereja';
  }
  return trimmedLocation;
}
