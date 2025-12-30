/*
  # Create jobs table

  1. New Tables
    - `jobs`
      - `id` (integer, primary key, auto-increment)
      - `title` (text, job title)
      - `description` (text, job description)
      - `category` (text, category like "Jobs", "Results", etc.)
      - `link` (text, URL or PDF link)
      - `date` (date, posting date)
      - `created_at` (timestamp, record creation time)
      - `updated_at` (timestamp, record update time)

  2. Security
    - Enable RLS on `jobs` table
    - Add policy for public read access (since job listings are public)
    - Add policy for authenticated users to insert/update (admin functionality)
*/

-- Create the jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL DEFAULT 'Jobs',
  link TEXT,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

-- Create policies
-- Allow public read access to jobs (since job listings are public information)
CREATE POLICY "Allow public read access to jobs"
  ON jobs
  FOR SELECT
  TO public
  USING (true);

-- Allow authenticated users to insert jobs (for admin functionality)
CREATE POLICY "Allow authenticated users to insert jobs"
  ON jobs
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Allow authenticated users to update jobs (for admin functionality)
CREATE POLICY "Allow authenticated users to update jobs"
  ON jobs
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Allow authenticated users to delete jobs (for admin functionality)
CREATE POLICY "Allow authenticated users to delete jobs"
  ON jobs
  FOR DELETE
  TO authenticated
  USING (true);

-- Create an index on category for faster filtering
CREATE INDEX IF NOT EXISTS idx_jobs_category ON jobs(category);

-- Create an index on date for faster sorting
CREATE INDEX IF NOT EXISTS idx_jobs_date ON jobs(date DESC);

-- Create a function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create a trigger to automatically update updated_at
CREATE TRIGGER update_jobs_updated_at
  BEFORE UPDATE ON jobs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();