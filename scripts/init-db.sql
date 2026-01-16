-- Initialize database with required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum types for better data integrity
DO $$ BEGIN
    CREATE TYPE skill_type AS ENUM ('IELTS', 'PARAGRAPH');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE level_type AS ENUM ('BEGINNER', 'INTERMEDIATE', 'ADVANCED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE exercise_status AS ENUM ('PUBLISHED', 'DRAFT');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE attempt_status AS ENUM ('PENDING', 'GRADED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE vocab_status AS ENUM ('SAVED', 'LEARNING', 'MASTERED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Grant all privileges to the writewise user
GRANT ALL PRIVILEGES ON DATABASE writewise TO writewise;
