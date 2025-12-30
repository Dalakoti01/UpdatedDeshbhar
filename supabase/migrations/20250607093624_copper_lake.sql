/*
  # Insert sample job entries

  1. Sample Data
    - Insert 3 sample job entries with different categories
    - Include realistic job titles, descriptions, and links
    - Set appropriate dates and categories

  2. Data Types
    - Jobs: Government job postings
    - Results: Exam result announcements
    - Admit Cards: Admit card availability notices
*/

-- Insert sample job entries
INSERT INTO jobs (title, description, category, link, date) VALUES
(
  'UPSC Civil Services Examination 2025',
  'Applications are invited for Civil Services Examination 2025 for recruitment to various services including IAS, IPS, IFS and other central services. Candidates must be graduates in any discipline with age between 21-32 years.',
  'Jobs',
  'https://upsc.gov.in/examinations/active-examinations/civil-services-examination',
  '2025-01-15'
),
(
  'SSC CGL 2024 Final Results Declared',
  'Staff Selection Commission has declared the final results for Combined Graduate Level Examination 2024. Candidates can check their results on the official website using their registration number and date of birth.',
  'Results',
  'https://ssc.nic.in/Portal/SchemeFolder/SchemeFolder?enc=3lHQnLXdHwT8mUmTGGlbfg%3d%3d',
  '2025-01-10'
),
(
  'IBPS PO Preliminary Exam Admit Card 2025',
  'Institute of Banking Personnel Selection has released the admit cards for Probationary Officer Preliminary Examination 2025. Candidates can download their admit cards from the official website.',
  'Admit Cards',
  'https://ibps.in/downloads/admit-card-po-prelims-2025.pdf',
  '2025-01-20'
);

-- Verify the inserted data
-- This is just for reference, the actual verification would be done through Supabase dashboard
-- SELECT * FROM jobs ORDER BY created_at DESC;