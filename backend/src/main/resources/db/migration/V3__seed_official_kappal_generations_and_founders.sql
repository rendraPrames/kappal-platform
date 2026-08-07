-- ============================================================
-- KAPPAL official heritage data - initial archive
-- ============================================================
-- Data source supplied by KAPPAL member on 2026-08-07.
--
-- Notes:
-- 1. Generation codes are not globally unique in the supplied archive
--    (for example KL and KW are reused), so the old unique constraint
--    on generations.code must be removed.
-- 2. The supplied sheet writes SABANARA as SB, while the previously
--    confirmed forest-number convention is K 283 SN = SABANARA.
--    SN is therefore kept as the canonical SABANARA code in this seed.
-- 3. Unknown Korum values marked "-" are stored as NULL.

ALTER TABLE generations
    DROP CONSTRAINT IF EXISTS uk_generations_code;

ALTER TABLE generations
    ADD COLUMN IF NOT EXISTS generation_number INTEGER NULL,
    ADD COLUMN IF NOT EXISTS korum_name VARCHAR(160) NULL,
    ADD COLUMN IF NOT EXISTS wakorum_name VARCHAR(160) NULL;

CREATE UNIQUE INDEX IF NOT EXISTS uk_generations_generation_number
    ON generations(generation_number)
    WHERE generation_number IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_generations_code
    ON generations(code);

CREATE TABLE IF NOT EXISTS organization_founders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(160) NOT NULL,
    nickname VARCHAR(80) NULL,
    role_label VARCHAR(80) NOT NULL DEFAULT 'INSTRUKTUR/PENDIRI',
    group_name VARCHAR(120) NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_organization_founders_full_name UNIQUE (full_name)
);

-- Remove the bootstrap/demo records from V2. They were only used to prove
-- the first API flow and must not remain in the real archive.
DELETE FROM memories
WHERE slug = 'jejak-pertama-di-arsip-digital';

DELETE FROM members
WHERE slug = 'anggota-k-283-sn'
  AND full_name = 'Contoh Anggota KAPPAL';

-- --------------------------------------------------------------------------
-- Founders / instructors - ELANG RIMBA
-- --------------------------------------------------------------------------
INSERT INTO organization_founders (full_name, nickname, role_label, group_name, sort_order)
VALUES
    ('YUDI ABRIANDI', 'KIDUY', 'INSTRUKTUR/PENDIRI', 'ELANG RIMBA', 1),
    ('IWAN TEDDY SETIAWAN', 'JADE', 'INSTRUKTUR/PENDIRI', 'ELANG RIMBA', 2),
    ('HARRY HARYONO', 'KUMANG', 'INSTRUKTUR/PENDIRI', 'ELANG RIMBA', 3),
    ('DADAN DESTHIANA', 'JOEY', 'INSTRUKTUR/PENDIRI', 'ELANG RIMBA', 4),
    ('YOGA PRAYOGA', 'EGOT', 'INSTRUKTUR/PENDIRI', 'ELANG RIMBA', 5)
ON CONFLICT (full_name) DO UPDATE SET
    nickname = EXCLUDED.nickname,
    role_label = EXCLUDED.role_label,
    group_name = EXCLUDED.group_name,
    sort_order = EXCLUDED.sort_order,
    updated_at = NOW();

-- --------------------------------------------------------------------------
-- Angkatan KAPPAL
-- year = Tahun PD (Pendidikan Dasar) from the supplied archive.
-- --------------------------------------------------------------------------
INSERT INTO generations (
    generation_number,
    year,
    name,
    code,
    slug,
    meaning,
    description,
    korum_name,
    wakorum_name
)
VALUES
    (1,  2000, 'WANARA',             'WR', 'wanara',             NULL, NULL, 'TANTY S ERTIANI',       NULL),
    (2,  2001, 'KABUT LEMBAH',       'KL', 'kabut-lembah',       NULL, NULL, 'EKA MERDEKAWATI',       NULL),
    (3,  2002, 'ELANG JAWA',         'EJ', 'elang-jawa',         NULL, NULL, 'IKEU HIKMAWATI',        NULL),
    (4,  2003, 'BADAI KABUT',        'BK', 'badai-kabut',        NULL, NULL, 'ULFA INDAH L RAHMAH',   NULL),
    (5,  2003, 'KALONG',             'KL', 'kalong',             NULL, NULL, 'ULFA INDAH L RAHMAH',   NULL),
    (6,  2004, 'KUMBANG',            'KM', 'kumbang',            NULL, NULL, 'ENDAH NURWULAN',        NULL),
    (7,  2005, 'KAKI SERIBU',        'KS', 'kaki-seribu',        NULL, NULL, 'AZWAR EFENDI',          NULL),
    (8,  2006, 'KELELAWAR',          'KW', 'kelelawar',          NULL, NULL, 'ASEP',                  NULL),
    (9,  2007, 'KALAJENGKING HITAM', 'KH', 'kalajengking-hitam', NULL, NULL, 'JAJANG F AZHARI',       NULL),
    (10, 2007, 'WALET HITAM',        'WH', 'walet-hitam',        NULL, NULL, 'EVA ROSDIANA F',        NULL),
    (11, 2008, 'LEMBAH BATU',        'LB', 'lembah-batu',        NULL, NULL, 'BRAMA P PRATAMA',       NULL),
    (12, 2009, 'SEMUT HITAM',        'SH', 'semut-hitam',        NULL, NULL, 'MAHADIKA SETIA P',      NULL),
    (13, 2010, 'SERIGALA',           'SG', 'serigala',           NULL, NULL, 'RIZKILLAH M AMIN',      NULL),
    (14, 2011, 'SANDEKALA',          'SK', 'sandekala',          NULL, NULL, 'PUTRI AMANDA S',        NULL),
    (15, 2012, 'KALA BANYU',         'KB', 'kala-banyu',         NULL, NULL, 'DIKY IRYAN P TANJUNG',  NULL),
    (16, 2013, 'WANASAGA',           'WS', 'wanasaga',           NULL, NULL, 'VIRGINIALOKA',          NULL),
    (17, 2014, 'SABANARA',           'SN', 'sabanara',           NULL, NULL, 'SELIA APRILIANTI',      NULL),
    (18, 2015, 'SAHASRABANA',        'SB', 'sahasrabana',        NULL, NULL, 'MIA',                   NULL),
    (19, 2016, 'MERPATI PUTIH',      'MP', 'merpati-putih',      NULL, NULL, 'IRHAM KAMIL',           NULL),
    (20, 2017, 'LEMBAH KALIANDRA',   'LK', 'lembah-kaliandra',   NULL, NULL, 'BAGAS D.O',             NULL),
    (21, 2018, 'ELANG HITAM',        'EH', 'elang-hitam',        NULL, NULL, 'RIDWAN HANAPI',         NULL),
    (22, 2019, 'LEBAH RAWA',         'LR', 'lebah-rawa',         NULL, NULL, 'WILHAN MOHAMAD ISA',    NULL),
    (23, 2020, 'KALA WASARA',        'KW', 'kala-wasara',        NULL, NULL, 'AMARULLAH ARYANANDIKA', NULL),
    (24, 2021, 'ABHIPRAYA BERLAN',   'AB', 'abhipraya-berlan',   NULL, NULL, 'NABIL FAWWAZ',          NULL),
    (25, 2022, 'AELLA TARA',         'AT', 'aella-tara',         NULL, NULL, NULL,                    NULL),
    (26, 2023, 'KELABANG',           'KG', 'kelabang',           NULL, NULL, NULL,                    NULL)
ON CONFLICT (slug) DO UPDATE SET
    generation_number = EXCLUDED.generation_number,
    year = EXCLUDED.year,
    name = EXCLUDED.name,
    code = EXCLUDED.code,
    meaning = EXCLUDED.meaning,
    description = EXCLUDED.description,
    korum_name = EXCLUDED.korum_name,
    wakorum_name = EXCLUDED.wakorum_name,
    updated_at = NOW();
