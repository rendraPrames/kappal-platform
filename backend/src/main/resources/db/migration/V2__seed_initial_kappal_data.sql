INSERT INTO generations (name, code, slug, meaning, description)
VALUES (
    'SABANARA',
    'SN',
    'sabanara',
    'Isi arti nama angkatan SABANARA di sini.',
    'Halaman awal angkatan SABANARA. Tahun, sejarah, foto, dan cerita dapat dilengkapi melalui admin pada tahap berikutnya.'
);

INSERT INTO members (generation_id, full_name, slug, forest_prefix, forest_sequence, generation_code, membership_status, bio)
SELECT id, 'Contoh Anggota KAPPAL', 'anggota-k-283-sn', 'K', 283, 'SN', 'ALUMNI',
       'Data contoh untuk menunjukkan format nomor rimba K 283 SN. Silakan ganti dengan data resmi.'
FROM generations WHERE slug = 'sabanara';

INSERT INTO memories (generation_id, title, slug, excerpt, story, location)
SELECT id,
       'Jejak Pertama di Arsip Digital',
       'jejak-pertama-di-arsip-digital',
       'Contoh kenangan untuk memulai museum digital KAPPAL.',
       'Halaman ini adalah contoh bagaimana foto, cerita perjalanan, lokasi, dan angkatan nantinya disimpan sebagai arsip lintas generasi.',
       'KAPPAL'
FROM generations WHERE slug = 'sabanara';
