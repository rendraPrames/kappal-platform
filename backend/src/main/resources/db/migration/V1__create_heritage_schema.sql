CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE generations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) NOT NULL,
    slug VARCHAR(120) NOT NULL UNIQUE,
    year INTEGER NULL,
    meaning TEXT NULL,
    description TEXT NULL,
    emblem_url TEXT NULL,
    cover_image_url TEXT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_generations_code UNIQUE (code)
);

CREATE TABLE members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    generation_id UUID NOT NULL REFERENCES generations(id) ON DELETE RESTRICT,
    full_name VARCHAR(160) NOT NULL,
    slug VARCHAR(180) NOT NULL UNIQUE,
    forest_prefix VARCHAR(10) NOT NULL DEFAULT 'K',
    forest_sequence INTEGER NOT NULL,
    generation_code VARCHAR(20) NOT NULL,
    generation_position VARCHAR(20) NOT NULL DEFAULT 'MEMBER',
    membership_status VARCHAR(30) NOT NULL DEFAULT 'ALUMNI',
    bio TEXT NULL,
    profile_image_url TEXT NULL,
    city VARCHAR(100) NULL,
    profession VARCHAR(120) NULL,
    is_public BOOLEAN NOT NULL DEFAULT TRUE,
    joined_at DATE NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_members_forest_number UNIQUE (forest_prefix, forest_sequence, generation_code),
    CONSTRAINT ck_members_generation_position CHECK (generation_position IN ('MEMBER','KORUM','WAKORUM')),
    CONSTRAINT ck_members_status CHECK (membership_status IN ('ACTIVE','ALUMNI','IN_MEMORIAM'))
);

CREATE INDEX idx_members_generation_id ON members(generation_id);
CREATE INDEX idx_members_forest_sequence ON members(forest_sequence);
CREATE INDEX idx_members_full_name_lower ON members(LOWER(full_name));

CREATE TABLE memories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    generation_id UUID NULL REFERENCES generations(id) ON DELETE SET NULL,
    title VARCHAR(180) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    excerpt VARCHAR(320) NULL,
    story TEXT NOT NULL,
    event_date DATE NULL,
    location VARCHAR(180) NULL,
    cover_image_url TEXT NULL,
    visibility VARCHAR(20) NOT NULL DEFAULT 'PUBLIC',
    published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT ck_memories_visibility CHECK (visibility IN ('PUBLIC','MEMBER_ONLY'))
);

CREATE INDEX idx_memories_generation_id ON memories(generation_id);
CREATE INDEX idx_memories_event_date ON memories(event_date DESC);

CREATE TABLE memory_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    memory_id UUID NOT NULL REFERENCES memories(id) ON DELETE CASCADE,
    asset_type VARCHAR(20) NOT NULL,
    asset_url TEXT NOT NULL,
    caption VARCHAR(240) NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT ck_memory_assets_type CHECK (asset_type IN ('IMAGE','VIDEO','DOCUMENT'))
);

CREATE INDEX idx_memory_assets_memory_id ON memory_assets(memory_id);
