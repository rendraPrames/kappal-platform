-- KAPPAL heritage backend R1
-- Convert the member forest number from numeric-only storage to the full
-- human-readable KAPPAL format, e.g. K 283 SN.
-- Existing numeric records are migrated from forest_prefix + forest_sequence + generation_code.

ALTER TABLE members DROP CONSTRAINT IF EXISTS uk_members_forest_number;

ALTER TABLE members
    ALTER COLUMN forest_sequence TYPE VARCHAR(50)
    USING TRIM(forest_prefix || ' ' || forest_sequence::text || ' ' || generation_code);

ALTER TABLE members
    ADD CONSTRAINT uk_members_forest_sequence UNIQUE (forest_sequence);
