-- Profiles table
CREATE TABLE profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    name VARCHAR(200),

    -- DISC Profile
    disc_dominance INTEGER CHECK (disc_dominance BETWEEN 0 AND 100),
    disc_influence INTEGER CHECK (disc_influence BETWEEN 0 AND 100),
    disc_steadiness INTEGER CHECK (disc_steadiness BETWEEN 0 AND 100),
    disc_conscientiousness INTEGER CHECK (disc_conscientiousness BETWEEN 0 AND 100),
    disc_primary_type VARCHAR(10),

    -- Belbin Roles
    primary_belbin_role VARCHAR(50),
    secondary_belbin_role VARCHAR(50),

    -- Motivation
    motivation_type VARCHAR(50),
    autonomy_score INTEGER CHECK (autonomy_score BETWEEN 0 AND 100),
    achievement_score INTEGER CHECK (achievement_score BETWEEN 0 AND 100),
    affiliation_score INTEGER CHECK (affiliation_score BETWEEN 0 AND 100),
    recognition_score INTEGER CHECK (recognition_score BETWEEN 0 AND 100),

    -- Generation
    generation VARCHAR(20),
    birth_year INTEGER,

    assessment_date TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_profiles_user_id ON profiles(user_id);
CREATE INDEX idx_profiles_disc_type ON profiles(disc_primary_type);
CREATE INDEX idx_profiles_belbin_role ON profiles(primary_belbin_role);
CREATE INDEX idx_profiles_generation ON profiles(generation);

-- Trigger for profiles
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
