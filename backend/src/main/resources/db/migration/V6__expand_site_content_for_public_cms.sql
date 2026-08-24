-- KAPPAL CMS content expansion. Existing administrator edits are preserved.
-- Legacy V4 defaults are upgraded only when they still contain the original V4 value.

UPDATE site_content SET content_value = 'KAPPAL — Tumbuh Bersama, Bertualang, Berkarya', updated_at = now() WHERE content_key = 'home.hero.title' AND content_value = 'Satria Wira Dharma Buana';
UPDATE site_content SET content_value = 'KAPPAL adalah wadah bagi pelajar untuk belajar, berkegiatan, membangun persaudaraan, mengasah keberanian, dan mencintai alam melalui pengalaman yang nyata.', updated_at = now() WHERE content_key = 'home.hero.description' AND content_value = 'Ruang keluarga besar KAPPAL lintas generasi untuk saling mengenal, menelusuri nomor rimba, dan menjaga cerita perjalanan dari setiap angkatan.';
UPDATE site_content SET content_value = 'Bukan Sekadar Kegiatan, Tapi Sebuah Perjalanan', updated_at = now() WHERE content_key = 'home.about.title' AND content_value = 'KAPPAL, tempat belajar dari alam dan tumbuh bersama.';
UPDATE site_content SET content_value = 'KAPPAL hadir sebagai ruang bagi pelajar untuk tumbuh melalui kegiatan organisasi, petualangan, pendidikan alam, dan pengalaman bersama. Setiap kegiatan menjadi kesempatan untuk belajar mengenal diri, membangun kepemimpinan, serta menjaga hubungan dengan sesama dan alam.', updated_at = now() WHERE content_key = 'home.about.description' AND content_value = 'KAPPAL adalah organisasi pelajar yang menjadi wadah untuk belajar, berkegiatan di alam, mengenal lingkungan, dan membangun persaudaraan melalui perjalanan bersama.';
UPDATE site_content SET content_value = 'TENTANG ORGANISASI', updated_at = now() WHERE content_key = 'about.organization_name' AND content_value = 'Kelompok Aktivitas Pelajar Pecinta Alam dan Lingkungan';
UPDATE site_content SET content_value = 'Belajar dari alam, tumbuh melalui pengalaman, dan melangkah bersama dalam persaudaraan.', updated_at = now() WHERE content_key = 'about.tagline' AND content_value = 'Satria Wira Dharma Buana';
UPDATE site_content SET content_value = 'KAPPAL merupakan wadah kegiatan pelajar yang mempertemukan semangat berorganisasi, aktivitas alam, petualangan, dan kebersamaan. Di dalamnya, anggota belajar mengambil tanggung jawab, menghadapi tantangan, menghargai sesama, serta membangun kepedulian terhadap lingkungan. Lebih dari sekadar kegiatan, KAPPAL menjadi bagian dari perjalanan yang membentuk pengalaman, karakter, dan persaudaraan lintas generasi.', updated_at = now() WHERE content_key = 'about.description' AND content_value = 'Organisasi pelajar yang menjadi tempat belajar, berkegiatan di alam, peduli terhadap lingkungan, dan membangun persaudaraan.';

INSERT INTO site_content (content_key, content_value) VALUES
('home.hero.primary_label', 'Kenali KAPPAL'),
('home.hero.secondary_label', 'Jelajahi Kegiatan'),
('home.intro.kicker', 'TENTANG KAPPAL'),
('home.intro.title', 'Bukan Sekadar Kegiatan, Tapi Sebuah Perjalanan'),
('home.intro.description', 'KAPPAL hadir sebagai ruang bagi pelajar untuk tumbuh melalui kegiatan organisasi, petualangan, pendidikan alam, dan pengalaman bersama. Setiap kegiatan menjadi kesempatan untuk belajar mengenal diri, membangun kepemimpinan, serta menjaga hubungan dengan sesama dan alam.'),
('home.intro.values', 'PERSAUDARAAN, KEBERANIAN, TANGGUNG JAWAB, KEDISIPLINAN, KEPEDULIAN ALAM'),
('home.moments.kicker', 'KEGIATAN KAPPAL'),
('home.moments.title', 'Belajar Lewat Pengalaman'),
('home.moments.description', 'Dari kegiatan alam hingga aktivitas organisasi, setiap perjalanan di KAPPAL menghadirkan pengalaman, tantangan, dan cerita yang membentuk karakter.'),
('home.moment1.label', 'PETUALANGAN'),
('home.moment1.title', 'Menjelajah Alam'),
('home.moment2.label', 'KEGIATAN PELAJAR'),
('home.moment2.title', 'Berkarya dan Berorganisasi'),
('home.moment3.label', 'PERSAUDARAAN'),
('home.moment3.title', 'Tumbuh Bersama'),
('home.founders.kicker', 'ELANG RIMBA'),
('home.founders.title', 'Mengenal Mereka yang Mengawali Perjalanan'),
('home.founders.description', 'Di balik perjalanan KAPPAL, ada para pendiri yang menanamkan semangat, nilai, dan tradisi yang terus diwariskan dari satu generasi ke generasi berikutnya.'),
('home.founders.link_label', 'Kenali Para Pendiri'),
('home.generations.kicker', 'LINTAS GENERASI'),
('home.generations.title', 'Satu Perjalanan, Banyak Generasi'),
('home.generations.description', 'Setiap angkatan meninggalkan cerita dan pengalaman masing-masing. Meski berbeda zaman, semangat kebersamaan dan kecintaan terhadap KAPPAL terus menjadi bagian dari perjalanan.'),
('home.generations.link_label', 'Jelajahi Angkatan'),
('home.number.kicker', 'NOMOR RIMBA'),
('home.number.title', 'Simbol, Identitas, dan Sebuah Perjalanan'),
('home.number.description', 'Nomor Rimba menjadi salah satu bagian khas dalam perjalanan KAPPAL. Di balik setiap nomor terdapat cerita, proses, dan identitas yang menjadi bagian dari tradisi organisasi.'),
('home.number.button_label', 'Mengenal Nomor Rimba'),
('home.archive.kicker', 'KENANGAN'),
('home.archive.title', 'Cerita yang Tetap Hidup'),
('home.archive.link_label', 'Lihat Arsip Kenangan'),
('about.hero.kicker', 'TENTANG KAPPAL'),
('about.hero.title', 'Tumbuh, Bertualang, dan Menjaga Persaudaraan'),
('about.hero.motto', 'Belajar dari alam, tumbuh melalui pengalaman, dan melangkah bersama dalam persaudaraan.'),
('about.intro.label', 'TENTANG ORGANISASI'),
('about.intro.title', 'Sebuah Ruang untuk Belajar dan Bertumbuh'),
('about.intro.description', 'KAPPAL merupakan wadah kegiatan pelajar yang mempertemukan semangat berorganisasi, aktivitas alam, petualangan, dan kebersamaan. Di dalamnya, anggota belajar mengambil tanggung jawab, menghadapi tantangan, menghargai sesama, serta membangun kepedulian terhadap lingkungan. Lebih dari sekadar kegiatan, KAPPAL menjadi bagian dari perjalanan yang membentuk pengalaman, karakter, dan persaudaraan lintas generasi.'),
('about.founders.kicker', 'ELANG RIMBA'),
('about.founders.title', 'Semangat yang Diteruskan dari Generasi ke Generasi'),
('about.founders.description', 'Setiap organisasi memiliki perjalanan yang berawal dari mereka yang berani memulai. Elang Rimba menjadi bagian dari jejak awal KAPPAL—orang-orang yang menanamkan semangat, nilai, dan tradisi yang kemudian diteruskan oleh generasi berikutnya.'),
('about.founders.link_label', 'Kenali Elang Rimba'),
('about.pillar1.title', 'PERSAUDARAAN'),
('about.pillar1.description', 'Membangun hubungan yang erat, saling menghargai, dan saling mendukung dalam setiap perjalanan.'),
('about.pillar2.title', 'KEBERANIAN'),
('about.pillar2.description', 'Berani menghadapi tantangan, mencoba hal baru, dan belajar dari setiap pengalaman.'),
('about.pillar3.title', 'TANGGUNG JAWAB'),
('about.pillar3.description', 'Belajar memegang amanah, disiplin dalam menjalankan peran, dan bertanggung jawab terhadap diri sendiri maupun kelompok.'),
('about.pillar4.title', 'KEPEDULIAN ALAM'),
('about.pillar4.description', 'Mengenal, menghargai, dan menjaga alam sebagai bagian penting dari setiap kegiatan dan perjalanan.'),
('about.creed.label', 'SEMANGAT KAPPAL'),
('about.creed.title', 'Satu langkah, satu cerita, satu persaudaraan.'),
('about.creed.button_label', 'Jelajahi Perjalanan KAPPAL')
ON CONFLICT (content_key) DO NOTHING;
