# Database Schema Reference

This document outlines the Supabase database tables required for the quiz functionality.

## Required Tables

### 1. `quiz_questions`

Stores quiz questions for each lesson.

**Columns:**
- `id` (UUID, Primary Key) - Auto-generated
- `lesson_id` (INTEGER) - References the lesson number (1-8)
- `question` (TEXT) - The question text
- `option_a` (TEXT) - First answer option
- `option_b` (TEXT) - Second answer option
- `option_c` (TEXT) - Third answer option
- `option_d` (TEXT) - Fourth answer option
- `correct_answer` (TEXT) - The correct answer (should be "a", "b", "c", or "d")
- `created_at` (TIMESTAMP) - Auto-generated timestamp

**Example SQL to create the table:**
```sql
CREATE TABLE quiz_questions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lesson_id INTEGER NOT NULL,
  question TEXT NOT NULL,
  option_a TEXT NOT NULL,
  option_b TEXT NOT NULL,
  option_c TEXT NOT NULL,
  option_d TEXT NOT NULL,
  correct_answer TEXT NOT NULL CHECK (correct_answer IN ('a', 'b', 'c', 'd')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index for faster lookups
CREATE INDEX idx_quiz_questions_lesson_id ON quiz_questions(lesson_id);
```

**Example data:**
```sql
INSERT INTO quiz_questions (lesson_id, question, option_a, option_b, option_c, option_d, correct_answer)
VALUES 
  (1, 'What is personal branding?', 'A logo design', 'How others perceive you', 'A marketing campaign', 'A social media account', 'b'),
  (1, 'Why is personal branding important?', 'It increases followers', 'It builds trust and credibility', 'It costs money', 'It requires no effort', 'b');
```

### 2. `user_progress`

Stores user quiz results and lesson completion status.

**Columns:**
- `id` (UUID, Primary Key) - Auto-generated
- `user_id` (UUID) - References `auth.users(id)` from Supabase Auth
- `lesson_id` (INTEGER) - The lesson number (1-8)
- `quiz_score` (NUMERIC) - Percentage score (0-100)
- `correct_answers` (INTEGER) - Number of correct answers
- `total_questions` (INTEGER) - Total number of questions
- `completed_at` (TIMESTAMP) - When the lesson was completed
- `created_at` (TIMESTAMP) - Auto-generated timestamp

**Example SQL to create the table:**
```sql
CREATE TABLE user_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id INTEGER NOT NULL,
  quiz_score NUMERIC(5, 2) NOT NULL,
  correct_answers INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, lesson_id)
);

-- Create indexes for faster lookups
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_lesson_id ON user_progress(lesson_id);
```

## Row Level Security (RLS) Policies

For security, you should enable Row Level Security on both tables:

### For `quiz_questions`:
```sql
-- Enable RLS
ALTER TABLE quiz_questions ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read questions
CREATE POLICY "Users can read quiz questions"
  ON quiz_questions
  FOR SELECT
  TO authenticated
  USING (true);
```

### For `user_progress`:
```sql
-- Enable RLS
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- Users can only see their own progress
CREATE POLICY "Users can view their own progress"
  ON user_progress
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Users can insert their own progress
CREATE POLICY "Users can insert their own progress"
  ON user_progress
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
```

## Setting Up in Supabase

1. **Go to your Supabase Dashboard**
2. **Navigate to Table Editor** in the left sidebar
3. **Click "New Table"** and create the tables as described above
4. **Add the RLS policies** for security
5. **Insert sample quiz questions** for testing

## Testing

After setting up the tables, you can test by:

1. Logging into your app
2. Navigating to `/dashboard`
3. Selecting a lesson
4. Clicking "Take Quiz"
5. Answering the questions
6. If you score 80%+, the result will be saved to `user_progress`

## Notes

- The `correct_answer` field should contain lowercase letters: "a", "b", "c", or "d"
- The `quiz_score` is stored as a percentage (0-100)
- The `UNIQUE(user_id, lesson_id)` constraint prevents duplicate progress entries for the same lesson
- RLS policies ensure users can only see and modify their own progress
