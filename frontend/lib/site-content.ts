export type SiteContent = Record<string, string>;

const API =
  process.env.API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "http://localhost:8080";

export const SITE_CONTENT_DEFAULTS: SiteContent = {
  "home.hero.title": "KAPPAL — Tumbuh Bersama, Bertualang, Berkarya",
  "home.hero.description": "KAPPAL adalah wadah bagi pelajar untuk belajar, berkegiatan, membangun persaudaraan, mengasah keberanian, dan mencintai alam melalui pengalaman yang nyata.",
  "home.hero.primary_label": "Kenali KAPPAL",
  "home.hero.secondary_label": "Jelajahi Kegiatan",

  "home.intro.kicker": "TENTANG KAPPAL",
  "home.intro.title": "Bukan Sekadar Kegiatan, Tapi Sebuah Perjalanan",
  "home.intro.description": "KAPPAL hadir sebagai ruang bagi pelajar untuk tumbuh melalui kegiatan organisasi, petualangan, pendidikan alam, dan pengalaman bersama. Setiap kegiatan menjadi kesempatan untuk belajar mengenal diri, membangun kepemimpinan, serta menjaga hubungan dengan sesama dan alam.",
  "home.intro.values": "PERSAUDARAAN, KEBERANIAN, TANGGUNG JAWAB, KEDISIPLINAN, KEPEDULIAN ALAM",

  "home.moments.kicker": "KEGIATAN KAPPAL",
  "home.moments.title": "Belajar Lewat Pengalaman",
  "home.moments.description": "Dari kegiatan alam hingga aktivitas organisasi, setiap perjalanan di KAPPAL menghadirkan pengalaman, tantangan, dan cerita yang membentuk karakter.",
  "home.moment1.label": "PETUALANGAN",
  "home.moment1.title": "Menjelajah Alam",
  "home.moment2.label": "KEGIATAN PELAJAR",
  "home.moment2.title": "Berkarya dan Berorganisasi",
  "home.moment3.label": "PERSAUDARAAN",
  "home.moment3.title": "Tumbuh Bersama",

  "home.founders.kicker": "ELANG RIMBA",
  "home.founders.title": "Mengenal Mereka yang Mengawali Perjalanan",
  "home.founders.description": "Di balik perjalanan KAPPAL, ada para pendiri yang menanamkan semangat, nilai, dan tradisi yang terus diwariskan dari satu generasi ke generasi berikutnya.",
  "home.founders.link_label": "Kenali Para Pendiri",

  "home.generations.kicker": "LINTAS GENERASI",
  "home.generations.title": "Satu Perjalanan, Banyak Generasi",
  "home.generations.description": "Setiap angkatan meninggalkan cerita dan pengalaman masing-masing. Meski berbeda zaman, semangat kebersamaan dan kecintaan terhadap KAPPAL terus menjadi bagian dari perjalanan.",
  "home.generations.link_label": "Jelajahi Angkatan",

  "home.number.kicker": "NOMOR RIMBA",
  "home.number.title": "Simbol, Identitas, dan Sebuah Perjalanan",
  "home.number.description": "Nomor Rimba menjadi salah satu bagian khas dalam perjalanan KAPPAL. Di balik setiap nomor terdapat cerita, proses, dan identitas yang menjadi bagian dari tradisi organisasi.",
  "home.number.button_label": "Mengenal Nomor Rimba",

  "home.archive.kicker": "KENANGAN",
  "home.archive.title": "Cerita yang Tetap Hidup",
  "home.archive.link_label": "Lihat Arsip Kenangan",

  "about.hero.kicker": "TENTANG KAPPAL",
  "about.hero.title": "Tumbuh, Bertualang, dan Menjaga Persaudaraan",
  "about.hero.motto": "Belajar dari alam, tumbuh melalui pengalaman, dan melangkah bersama dalam persaudaraan.",

  "about.intro.label": "TENTANG ORGANISASI",
  "about.intro.title": "Sebuah Ruang untuk Belajar dan Bertumbuh",
  "about.intro.description": "KAPPAL merupakan wadah kegiatan pelajar yang mempertemukan semangat berorganisasi, aktivitas alam, petualangan, dan kebersamaan. Di dalamnya, anggota belajar mengambil tanggung jawab, menghadapi tantangan, menghargai sesama, serta membangun kepedulian terhadap lingkungan. Lebih dari sekadar kegiatan, KAPPAL menjadi bagian dari perjalanan yang membentuk pengalaman, karakter, dan persaudaraan lintas generasi.",

  "about.founders.kicker": "ELANG RIMBA",
  "about.founders.title": "Semangat yang Diteruskan dari Generasi ke Generasi",
  "about.founders.description": "Setiap organisasi memiliki perjalanan yang berawal dari mereka yang berani memulai. Elang Rimba menjadi bagian dari jejak awal KAPPAL—orang-orang yang menanamkan semangat, nilai, dan tradisi yang kemudian diteruskan oleh generasi berikutnya.",
  "about.founders.link_label": "Kenali Elang Rimba",

  "about.pillar1.title": "PERSAUDARAAN",
  "about.pillar1.description": "Membangun hubungan yang erat, saling menghargai, dan saling mendukung dalam setiap perjalanan.",
  "about.pillar2.title": "KEBERANIAN",
  "about.pillar2.description": "Berani menghadapi tantangan, mencoba hal baru, dan belajar dari setiap pengalaman.",
  "about.pillar3.title": "TANGGUNG JAWAB",
  "about.pillar3.description": "Belajar memegang amanah, disiplin dalam menjalankan peran, dan bertanggung jawab terhadap diri sendiri maupun kelompok.",
  "about.pillar4.title": "KEPEDULIAN ALAM",
  "about.pillar4.description": "Mengenal, menghargai, dan menjaga alam sebagai bagian penting dari setiap kegiatan dan perjalanan.",

  "about.creed.label": "SEMANGAT KAPPAL",
  "about.creed.title": "Satu langkah, satu cerita, satu persaudaraan.",
  "about.creed.button_label": "Jelajahi Perjalanan KAPPAL",
};

export async function getSiteContent(): Promise<SiteContent> {
  try {
    const response = await fetch(`${API}/api/public/content`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return SITE_CONTENT_DEFAULTS;
    }

    const remote = (await response.json()) as Record<string, string>;

    return {
      ...SITE_CONTENT_DEFAULTS,
      ...remote,
    };
  } catch {
    return SITE_CONTENT_DEFAULTS;
  }
}

export function contentValue(
  content: SiteContent,
  key: string,
): string {
  return content[key] ?? SITE_CONTENT_DEFAULTS[key] ?? "";
}

export function contentList(
  content: SiteContent,
  key: string,
): string[] {
  return contentValue(content, key)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}
