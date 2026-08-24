CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(80) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    display_name VARCHAR(160) NOT NULL DEFAULT 'Administrator',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_content (
    content_key VARCHAR(120) PRIMARY KEY,
    content_value TEXT NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO site_content (content_key, content_value) VALUES
('home.hero.title', 'Satria Wira Dharma Buana'),
('home.hero.description', 'Ruang keluarga besar KAPPAL lintas generasi untuk saling mengenal, menelusuri nomor rimba, dan menjaga cerita perjalanan dari setiap angkatan.'),
('home.about.title', 'KAPPAL, tempat belajar dari alam dan tumbuh bersama.'),
('home.about.description', 'KAPPAL adalah organisasi pelajar yang menjadi wadah untuk belajar, berkegiatan di alam, mengenal lingkungan, dan membangun persaudaraan melalui perjalanan bersama.'),
('about.organization_name', 'Kelompok Aktivitas Pelajar Pecinta Alam dan Lingkungan'),
('about.tagline', 'Satria Wira Dharma Buana'),
('about.description', 'Organisasi pelajar yang menjadi tempat belajar, berkegiatan di alam, peduli terhadap lingkungan, dan membangun persaudaraan.')
ON CONFLICT (content_key) DO NOTHING;
