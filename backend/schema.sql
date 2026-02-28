-- PawAdopt Database Schema for Supabase

-- 1. Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create 'pets' table
CREATE TABLE IF NOT EXISTS pets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    breed TEXT NOT NULL,
    age TEXT NOT NULL,
    gender TEXT NOT NULL,
    distance TEXT,
    location TEXT,
    tags TEXT[] DEFAULT '{}',
    image TEXT,
    description TEXT,
    price TEXT DEFAULT '免费',
    is_favorite BOOLEAN DEFAULT FALSE,
    category TEXT NOT NULL, -- 'cat', 'dog', 'other'
    weight TEXT,
    vaccine TEXT,
    neutered TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create 'messages' table
CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type TEXT NOT NULL, -- 'system', 'user'
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    time TEXT NOT NULL,
    unread BOOLEAN DEFAULT TRUE,
    unread_count INTEGER DEFAULT 0,
    avatar TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Create 'user_profile' table
CREATE TABLE IF NOT EXISTS user_profile (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    avatar TEXT,
    favorites_count INTEGER DEFAULT 0,
    published_count INTEGER DEFAULT 0,
    pending_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Add some basic indexes for performance
CREATE INDEX IF NOT EXISTS idx_pets_category ON pets(category);
CREATE INDEX IF NOT EXISTS idx_messages_unread ON messages(unread);

-- 6. Enable Row Level Security (RLS)
ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profile ENABLE ROW LEVEL SECURITY;

-- 7. Add Policies (Allow public read for this demo)
-- For 'pets': everyone can read
CREATE POLICY "Allow public read for pets" ON pets FOR SELECT USING (true);
CREATE POLICY "Allow service_role full access for pets" ON pets FOR ALL USING (auth.role() = 'service_role');

-- For 'messages': everyone can read/insert for this demo
CREATE POLICY "Allow public read for messages" ON messages FOR SELECT USING (true);
CREATE POLICY "Allow public insert for messages" ON messages FOR INSERT WITH CHECK (true);

-- For 'user_profile': everyone can read
CREATE POLICY "Allow public read for user_profile" ON user_profile FOR SELECT USING (true);
CREATE POLICY "Allow service_role full access for profiles" ON user_profile FOR ALL USING (auth.role() = 'service_role');
