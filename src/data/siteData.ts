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
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrAdmNqD80VmJRxGjGFt_TCN_1z50OF0n3ltjfeuwXU94SMXNx5HJtzjxyd_4ZO5w2-Zge5ZG60VszqOoR1Pyqu1E5rCsxw_J2TsAXuz3OaH2NPAPNfXRiYV3lfesuJ5bH8mVo1aQaOE7CakBeESuqGPtshYIltAwuPzh4K3kzapxwFyDFmBiR2dk9YGkMGZNAugebbLV73zv48JiXM2JUQgSa8X1Ms6cSaybK209VHStomod0yIgF-MosmN',
  alt: 'Logo PKBM Hidayatunissa Al-Anwariyah',
};

export const HERO_BUILDING_IMAGE: PhotoItem = {
  id: 'hero-building',
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrCcG67_jp8iQ36SJk0G9ZFNibaMiTPG8h1M_xbEA6GQmvgrnmO98YrPt-g6sQ2ac9PZO_91pWsF-A0FMFjNChT7nkeKkzLtZbm_0TJ3xgzA70vjbePNb1mDd0UuZJozTK-_GQlX9dJBSsenDvF6qfSG0w9ayDVMWXo486Qhu4I0BtginmcwE3xjwVYui4b3QrL8JcbuKk4x-r-lcY1gBlbru7ks69P2tFuSGqM7wa6JKUsYF3WFgJvcOjS8',
  alt: 'Gedung sekolah PKBM Hidayatunissa Al-Anwariyah bercat biru dan kuning dengan spanduk resmi sekolah',
};

export const GROUP_PHOTO: PhotoItem = {
  id: 'group-photo',
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrC2kFVYlqoHHPrYVB6D_oJNriBE8F9NkWNlxPlhthmd89VPxJ5SR8seWaMp3njDGmPGJoRb3m1yGCgzT829af-oFGzJJrbwUiry1s4Iwk6eqFyD3pTyyhMW596uHrey6EBXH3zNSIAGNyrEwPp2weZem6HVtO5KXEAsM-T97j5hf3aI936pnZnsyHrxzKuoFOGL_uTCv9wxnZ8tGbz-QkPz8LqG6pVIVs-91dr8Mt3M96c5W1f503X1-82D',
  alt: 'Siswa dan tutor PKBM Hidayatunissa Al-Anwariyah bersama memegang spanduk resmi sekolah',
};

export const ABOUT_PHOTO: PhotoItem = {
  id: 'about-photo',
  src: 'https://lh3.googleusercontent.com/aida/ALJJyrCl3kNKUoxjULamivusGp_SSmgf-n-gOG-RuqVh0LRSfdoOOJBEAhzmQoM9u3QcRZzwOBAgIWvGqhikkaoKMx2cUqrbFJRJ4fN-Xr05Q1xKmMaz7TCstwgc8IuQm70Wv_1Rwgjlwd172ca41JaIRU9XuOPg5OqvKmujTmh3Mmo_6QXdZZIE0qFWRC5ABDPrxHHmMnNhL7N63N_GrYkt-M602Mm4wLgrpGKp9AFWyPAJNQVQSFIu4Fk_jmNZ',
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
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCUqOOP0TWspvg6KaVU1G7_yPI3_4khuYxZMBYvGiyDlGeGXN5m-UYdHyuht0hRxGdTkk5AmJZOIpFRR9TQfjw09pod1jfUW973jk6pKzfIu_9lfIv74dbcIDYAk-rte8nobGUsv3Pj0kRDYEAAH3-0w7t9OennAQgz3_E6RRfsctSk7FQepKHJHsx81nxU9ATdKx0YmYAvF1CQ4y3tja1t7vk7Mq5Whq2iHOQzEj2DTFB3DKxlqzqAcvQ',
    alt: 'Siswa mengikuti kegiatan belajar di meja lipat ruang kelas PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'kelas-2',
    category: 'kelas',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAsR6z3OTVGH1ZwhK-lGTbZVUAhtaqfz-ag2NYydoxbS7MAjN1NHkZCg-eFxZenfncxUt2k92G8eqq1wKPCljLTi5Zm32ig9-iB6wVl2_XZAcu1VHWnbzs-jHHvBv0aapar9ryuZKfiS6JYOOg68TElnM9ZP11fqW14wQ8dkBeoqOZunWKfnO2VYJ1i48cdyn6ZnQJMHirDwyIpmpQg0kOi25Ww-5eqUgGSs6GVHiSJXLFZbzgHUmOKJnHA',
    alt: 'Siswa dan tutor tersenyum bersama di dalam ruang kelas PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'kelas-3',
    category: 'kelas',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCZunwMtpWUqcdrMsfAN8fb9aSv8YbumeA1U9YYpV6MW4H8Yvr_Z8bUKYRulHbGvYCQmv3ykRthTwn8RzZvLkrtyigSOVTGBHyBMjCwcofXtfovwOtBgEHpgybdagHrNg-ddaXQZpYMZZ4bnRNf0qboYVGHqDEyT1v4OqA5cBtstqNbnQYh_Y-igs81YTaQlzfqw2aPt8O6njEnGcTNzJsLq_HUwZAKETJkqR708rCS_fYCl-tkKGl8Kwqg',
    alt: 'Suasana ruang kelas yang terang saat siswa belajar bersama di meja lipat',
  },
  {
    id: 'kelas-4',
    category: 'kelas',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDQ0Z9NYG0zqc1jmGlhfI9l-_As05h0KmT7--CI_bHXodjFOxyNrIj7JPPs6fZl21QMuFSze-8KZ9DbvzmINezwPnflUgGM6oMBmHrJZk7o5p0EuUbATlzw_OAweh7P9BC1w58efosNKXyaTvTcCMFgpMVO-56eYDpghLYT5FAKQMcFEIuKaTEt3vQI97RmW_-5v5-ONNeDD2kGbfs79671uQNKJSyUokJgatfLNd3ap9Bq5r31gGpQjQ2X',
    alt: 'Siswi fokus mengerjakan tugas belajar di ruang kelas PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'kelas-5',
    category: 'kelas',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD9agCzBO-ANQI8cDhum13UCWuWJlwLhwCH4PLxxYlgL8oetd4UTroMlyQeGQykj3Fb9t9pOp6jj2GkrqtNhfuFf28oOzAs_rfYo9iVulLgj6RLRSfhg3R9kwDEmtdmbWevR3WaMEq1r0K4hN2M8DdgpgtFTD6dOPA_oAZ2umTwmzAi27RVKO6BK_F3ezZB8K2n7PpwHbtGZsRKRUscFQtT52t1EEa6Rs_E_cqOl74QZnWtgSa3bjxvoKUZ',
    alt: 'Tutor memimpin diskusi materi pelajaran di depan kelas bersama siswa',
  },
  {
    id: 'kelas-6',
    category: 'kelas',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCPIATSh-RcoyfnTaIzvh_AWw7FixaFrQpHH068fKtXiiKVMvLpeQ6zT7Lk-PokwPmbPJ-YyFDRJpTeV3mh-VwLbIay45uwD_gRMpehtwwIdBgEGu4g2yTIY5aQm8rP2dCNrM5h8AD9RLjpyXGjIyVwNDndpN3W5GC8AE9UxTdm0F4HY_JQ3eY40LhGWDw51M3CKD8TFQPt-1FlEod7LvsI2k_Rg21mn7ptbsiGLpxXcuwo6T0iqROy6SRw',
    alt: 'Siswa mengerjakan lembar tugas dengan pendampingan tutor di kelas',
  },
  {
    id: 'kelas-7',
    category: 'kelas',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDDDoy_I4fmSJ1YoBzieP669E8XZLKDzc_Yb_Hm__K3oOWxE99mjcDULAuy2-xGJQt9OCyLXudyZ-LQ_Jp-z3UnJiwnj-iIobmdHaXrkjbihKY1X1Uzalc6aAY0fgGPyxFAwVecyYTSQE2585Vsw36FXZqJeCB1ifMUth5w5sbF_Ol7kTc9jOtDfJTJkdPsYd6q2XEFXwWr4DHbLi5bOmO-rPqgwBGdUFXVL-U8eO04px-BWt-NTL-EfwZF',
    alt: 'Sesi pembelajaran tatap muka bersama tutor di PKBM Hidayatunissa Al-Anwariyah',
  },
  {
    id: 'kelas-8',
    category: 'kelas',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBWfy10I7M6SsukEa-DqND50FQHIjDpKGEvm-9HMP3qA3agDXCod8_aXZ5x6TAMhDoKatoh_HLdlAM_hD5YDhHgblvBprCBCwUPShqCKCJPmdgJTO0gxMHQRRZJcMMJusv3OBOikaiK3l62bYLS8CezvYrBdSNa998d9LSlR8x0LN8jQk1Sard2ChUbNNP-FkcDXwJ7i1dk8LAsb91cITSNYjSHOICgB8Fn7miKaapRBpvzGsN_uhtLchY',
    alt: 'Tutor membimbing siswa mengerjakan latihan soal di ruang kelas',
  },
  {
    id: 'kegiatan-1',
    category: 'kegiatan',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCy8jH287jzqh658jKdiGrLJ4s94qfklTCGtB4trmx9HHDK-AwW2Et8YuFFX-kcBZuqswKCs53toDomB3HzPBXrRAnm9gk1nhNi2P87k0-d8CF927_Q6uPIx2JZ-SHrxgU-m-J12j1cIzdy8BT2nmbEqQvXi8xF_LnhacTbLivGR59f_TtU-TqGRm1hcGZGM6aj675ITbdaa-EtTvLUxElu09MEFXIlEBqnDnN7Rmf7JNpN_cRHqJM5eQk',
    alt: 'Foto bersama siswa dan tutor PKBM Hidayatunissa Al-Anwariyah di ruang kegiatan',
  },
  {
    id: 'kegiatan-2',
    category: 'kegiatan',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrC1H7mojHGMpXFhAJHzBTTyNsjO1K8EiiVBQFkNo-8q5fZfJRCHz_7WHNX0gfFQc_myci-DlAcY3zKB2-9MiKTjiIMIZY30dCqvvLfJ4msJZZu5ggp5ZPEBU7CeT7-QCDToMLCNGqvlR4L0HgDaCuVxzEVaOohGInuDncfv47jHpVFyWhLe0OMtrygMn3bys-ky4KqQYNh6glo49bAeHSt6UWidhQ9TbKqBqeyYOmD2SFfuEGe0j7sVx0zh',
    alt: 'Kebersamaan siswa dan tutor setelah sesi kegiatan sekolah',
  },
  {
    id: 'kegiatan-3',
    category: 'kegiatan',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBiEUpWqcCCgzM5Df01LDr-FaM_QZ1awUxmeDs9hverd-WqCWp9XkyqkQWGwS66I1D_WS_mQoteI1aqWpuwG2E6m8aZti4U5VjLwtg6N8KZSJc9Zv-rdrGA1V6Zh05zJZH_XTlvKkMwwOrfjslAJgryPzwGYhDFaqxitbhsBWx2XRiQzSFAtt27zUINbC3_EuEBCELCvG1qcG2h0PsYKrvVpNaNF0STnQcD7hkjA41p8-vOC9vXVuGtkNk',
    alt: 'Sesi pembukaan kegiatan bersama tutor dan siswa di ruang aula',
  },
  {
    id: 'kegiatan-4',
    category: 'kegiatan',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAyQep4gyAAt44vm0zN6BR09Cxbpp_3YFB3zW4FkuArL8c_t3i0kOZvoPOge0Pksey0RzcQpIr-UXBipBdQNMruX5nYteUuLFYHUR3ojvBHALC4Nmotu78XFXRdkZRR8IzKbhXUf7beBy8JSvR2NFixbCnU_siP5dRD_1C6loRr8xvmrblb3RniaRhPS77UoR_Mn9A61pK0gMcsJJrNC1q-g5ouPRRoIBaQZ0PRXlIlw3VTkzIx2QokREmf',
    alt: 'Tutor menyampaikan materi dan arahan kepada siswa di ruang kegiatan',
  },
  {
    id: 'kegiatan-5',
    category: 'kegiatan',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAGlHQ8_IOLz5Vf8H1f_Pz0pGpaIBZ179o_zABltBFu9ygEIAsP4axoHP9i7cwtIpvDP17rQHH2oTMt2-0AazRVkChr33dPO_01maEjHB-k9YifME28YCG67CfB4FbDea8fdlKRcw7wapUmpmBen2gnHkVSz8Nvm4bQTu7tn-weSWgncl_OL5u3vHdD9frNViPnR-4zU_gvWuD_8zTLE3kc3-F20pZNdh_HDAhnaM8Sdzsx28kI3NKMdT7J',
    alt: 'Siswi memimpin doa pembuka kegiatan bersama tutor dan peserta',
  },
  {
    id: 'kegiatan-6',
    category: 'kegiatan',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAe8OJLnA-OlRHJURjFYaoIB_FgjPPYRTGw_DL4XPDE7BHL6AuRkQhFBLw5FS7Nf58B6JNsKrQEUKGZ6C8DB-FzEmIFAq5kD9gPyfMw7EjzFPqQz1tB11zilb2zAxc4RFw_cF_uyjT0eDj-i4Al_Dcj3meq-RokrueSNm7HBraYe00OU38tneoLLIN_ysfRPwvzj-KZ-Gw_5qpGE0S34sR9wooRS0IxO1tH_WPy1WWBK4LdzF0C_QOROwZ9',
    alt: 'Foto bersama para tutor pada Kegiatan Peningkatan Kompetensi Tutor PKBM Tahun 2026',
  },
  {
    id: 'kegiatan-7',
    category: 'kegiatan',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBTb88rRgtEjvS4c5DTIH8IjxFXM4SVf10tSp8wa-lcK5WbI9wDtYXVbDZWCZo4iWbJvMLYb-djx17FGfN1Frh7HIwfc8xkw1hKCONksTBB5DO3Cs9uD4WVUA7ywzW0NDnhDhyQ_cnEK1hOZlLTkU3w2s_XkUgrbkSvE273LgG4dVT_hGJRbVLkubXNsAz6njCr-zDE84P8HJYwKoHxVJXS7zomAAl1tIwUsde3MhQmxHBovcLhEzjgizM',
    alt: 'Para tutor melambaikan tangan bersama saat kegiatan peningkatan kompetensi tutor 2026',
  },
  {
    id: 'kegiatan-8',
    category: 'kegiatan',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAFT5peFhwiPllAOxiU2E7qhHB5zPvksGj3IbOX8yrNoi1d_a4V-Oudxh4m4VCMIVyi-HX_8IkILYkdgL-qDZdMH0o0GaFuP-wMAfarwxvdQq6Ek5XwsBG14Up1quzlc4be8-KJCWbuPHdri2UU6_HH_y5IPn0h3VG8IxsVN4JhTcbCBI_rcGHw5UmLZsyiao3Zri2mp69w4JEkZEn6OyAS56hSQaPqk0Eolbkm84ULl1SnR_4fR-hR2Lti',
    alt: 'Kebersamaan tim tutor PKBM Hidayatunissa Al-Anwariyah pada kegiatan kompetensi 2026',
  },
  {
    id: 'kegiatan-9',
    category: 'kegiatan',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDFhL2nY-qMS04TMCWcntzD9XbcROFGsb0TEG1JG2kgg2b3uiiYdQcokR7wLW9T4eTVzwJXhRWpyVHxQk48DoAKRtw_fEojnUsxwjp-dWv9QkhwHbW7-Xqx7ocxLiBQ4n4BzIUBiIPbl2aygZDNPpDH3SN_zHRyMVm6iUVnIgU65dz9qCulsX9F-dSgcqg_2HJ9CVh3yo2No6F583lyYRpo6rmhHqUMipHRNymU86NXdLbnYMyU2kMnrpo',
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
