export type GalleryCategory = 'all' | 'kelas' | 'kegiatan';

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  category?: Exclude<GalleryCategory, 'all'>;
}

export interface ProgramItem {
  id: string;
  title: string;
  description: string;
}

export interface EnrollmentStep {
  number: string;
  title: string;
  description: string;
}

export interface SocialLinkItem {
  id: 'whatsapp' | 'facebook' | 'instagram' | 'tiktok';
  label: string;
  handle: string;
  href: string;
  ariaLabel: string;
}

export const SCHOOL_INFO = {
  name: 'PKBM Hidayatunissa Al-Anwariyah',
  shortLocation: 'Kec. Pamijahan, Kab. Bogor',
  fullAddress: 'Kp. Babakan, Desa Gunung Menyan, Kec. Pamijahan, Kab. Bogor',
  period: 'SPMB tahun pelajaran 2027–2028',
  whatsappNumber: '6288212861198',
  whatsappDisplay: '0882-1286-1198',
  npsn: 'P2970543',
  licenseNumber: '500.16.7.2/081/00003/DPMPTSP/2025',
  serviceHours: 'Setiap hari 07:00-17:00',
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg = 'Halo, saya ingin mendaftar di PKBM Hidayatunissa Al-Anwariyah';
  return `https://wa.me/${SCHOOL_INFO.whatsappNumber}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export function getProgramWhatsAppUrl(programTitle: string): string {
  return getWhatsAppUrl(
    `Halo, saya ingin bertanya tentang program ${programTitle} di PKBM Hidayatunissa Al-Anwariyah`
  );
}

export const LOGO_IMAGE: PhotoItem = {
  id: 'logo',
  src: '/images/logo.png',
  alt: 'Logo PKBM Hidayatunissa Al-Anwariyah',
};

export const HERO_BUILDING_IMAGE: PhotoItem = {
  id: 'hero-building',
  src: '/images/hero-building.jpg',
  alt: 'Gedung sekolah PKBM Hidayatunissa Al-Anwariyah bercat biru dan kuning dengan spanduk resmi sekolah',
};

export const GROUP_PHOTO: PhotoItem = {
  id: 'group-photo',
  src: '/images/group-photo.jpg',
  alt: 'Siswa dan tutor PKBM Hidayatunissa Al-Anwariyah bersama memegang spanduk resmi sekolah',
};

export const ABOUT_PHOTO: PhotoItem = {
  id: 'about-photo',
  src: '/images/about-photo.jpg',
  alt: 'Kebersamaan tutor dan warga belajar di ruang belajar PKBM Hidayatunissa Al-Anwariyah, Pamijahan, Bogor',
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'paket-a',
    title: 'Paket A',
    description:
      'Setara SD / MI — Pembelajaran membaca, menulis, berhitung, dan pengetahuan dasar untuk membangun fondasi pendidikan yang kuat.',
  },
  {
    id: 'paket-b',
    title: 'Paket B',
    description:
      'Setara SMP / MTs — Pendidikan kesetaraan menengah pertama dengan bimbingan tutor dan jadwal belajar yang menyesuaikan aktivitas Anda.',
  },
  {
    id: 'paket-c',
    title: 'Paket C',
    description:
      'Setara SMA / SMK / MA — Pendidikan kesetaraan menengah atas untuk persiapan kuliah, dunia kerja, dan peningkatan keterampilan hidup.',
  },
];

export const ENROLLMENT_STEPS: EnrollmentStep[] = [
  {
    number: '01',
    title: 'Hubungi sekolah',
    description:
      'Kirim pesan ke WhatsApp resmi kami di 0882-1286-1198 untuk menanyakan paket belajar dan jadwal pertemuan.',
  },
  {
    number: '02',
    title: 'Siapkan berkas',
    description:
      'Siapkan fotokopi ijazah terakhir, fotokopi Kartu Keluarga, fotokopi akta kelahiran, dan pas foto berwarna latar merah.',
  },
  {
    number: '03',
    title: 'Isi formulir',
    description:
      'Datang ke sekretariat sekolah di Kp. Babakan atau isi formulir pendaftaran dengan bantuan petugas kami.',
  },
  {
    number: '04',
    title: 'Mulai belajar',
    description:
      'Setelah berkas terverifikasi, Anda langsung mendapatkan jadwal kelas dan pendampingan dari tutor kami.',
  },
];

export const GALLERY_PHOTOS: PhotoItem[] = [
  {
    id: 'kelas-1',
    category: 'kelas',
    src: '/images/kelas-1.jpg',
    alt: 'Siswa mengikuti kegiatan belajar di meja lipat ruang kelas PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'kelas-2',
    category: 'kelas',
    src: '/images/kelas-2.jpg',
    alt: 'Siswa dan tutor tersenyum bersama di dalam ruang kelas PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'kelas-3',
    category: 'kelas',
    src: '/images/kelas-3.jpg',
    alt: 'Suasana ruang kelas yang terang saat siswa belajar bersama di meja lipat',
  },
  {
    id: 'kelas-4',
    category: 'kelas',
    src: '/images/kelas-4.jpg',
    alt: 'Siswi fokus mengerjakan tugas belajar di ruang kelas PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'kelas-5',
    category: 'kelas',
    src: '/images/kelas-5.jpg',
    alt: 'Tutor dan siswa sedang mempersiapkan pembelaran di ruang kelas PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'kelas-6',
    category: 'kelas',
    src: '/images/kelas-6.jpg',
    alt: 'Siswa mengerjakan lembar tugas dengan pendampingan tutor di kelas',
  },
  {
    id: 'kelas-7',
    category: 'kelas',
    src: '/images/kelas-7.jpg',
    alt: 'Sesi pembelajaran tatap muka bersama tutor di PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'kelas-8',
    category: 'kelas',
    src: '/images/kelas-8.jpg',
    alt: 'Tutor membimbing siswa mengerjakan latihan soal di ruang kelas',
  },
  {
    id: 'kegiatan-1',
    category: 'kegiatan',
    src: '/images/kegiatan-1.jpg',
    alt: 'Foto bersama siswa dan tutor PKBM Hidayatunissa Al-Anwariyah di ruang kegiatan',
  },
  {
    id: 'kegiatan-2',
    category: 'kegiatan',
    src: '/images/kegiatan-2.jpg',
    alt: 'Kebersamaan siswa dan tutor setelah sesi kegiatan sekolah',
  },
  {
    id: 'kegiatan-3',
    category: 'kegiatan',
    src: '/images/kegiatan-3.jpg',
    alt: 'Sesi pembukaan kegiatan bersama tutor dan siswa di ruang aula',
  },
  {
    id: 'kegiatan-4',
    category: 'kegiatan',
    src: '/images/kegiatan-4.jpg',
    alt: 'Siswa dan tutor PKBM Hidayatunissa Al-Anwariyah mengikuti kegiatan foto bersama ',
  },
  {
    id: 'kegiatan-5',
    category: 'kegiatan',
    src: '/images/kegiatan-5.jpg',
    alt: 'Siswi memimpin doa pembuka kegiatan bersama tutor dan peserta',
  },
  {
    id: 'kegiatan-6',
    category: 'kegiatan',
    src: '/images/kegiatan-6.jpg',
    alt: 'Foto bersama para tutor pada Kegiatan Peningkatan Kompetensi Tutor PKBM Tahun 2026',
  },
  {
    id: 'kegiatan-7',
    category: 'kegiatan',
    src: '/images/kegiatan-7.jpg',
    alt: 'Para tutor melambaikan tangan bersama saat kegiatan peningkatan kompetensi tutor 2026',
  },
  {
    id: 'kegiatan-8',
    category: 'kegiatan',
    src: '/images/kegiatan-8.jpg',
    alt: 'Kebersamaan tim tutor PKBM Hidayatunissa Al-Anwariyah pada kegiatan kompetensi 2026',
  },
  {
    id: 'kegiatan-9',
    category: 'kegiatan',
    src: '/images/kegiatan-9.jpg',
    alt: 'Semangat para tutor pada Kegiatan Peningkatan Kompetensi Tutor PKBM Tahun 2026',
  },
];

export const ALL_LIGHTBOX_PHOTOS: PhotoItem[] = [
  GROUP_PHOTO,
  ...GALLERY_PHOTOS,
  ABOUT_PHOTO,
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: SCHOOL_INFO.whatsappDisplay,
    href: getWhatsAppUrl(),
    ariaLabel: 'WhatsApp PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: '@pkbm_hidayatunnisaalanwariyah',
    href: 'https://www.facebook.com/pkbm_hidayatunnisaalanwariyah',
    ariaLabel: 'Facebook PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@pkbm_hidayatunissaalanwariyah',
    href: 'https://www.instagram.com/pkbm_hidayatunissaalanwariyah?bqrl=MTU4eG1vbWFmZ3J0',
    ariaLabel: 'Instagram PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: '@pkbm_hidayatunisa',
    href: 'https://www.tiktok.com/@pkbm_hidayatunisa',
    ariaLabel: 'TikTok PKBM Hidayatunissa Al-Anwariyah',
  },
];

export const FOOTER_SOCIAL_ORDER: SocialLinkItem['id'][] = [
  'facebook',
  'instagram',
  'tiktok',
  'whatsapp',
];
