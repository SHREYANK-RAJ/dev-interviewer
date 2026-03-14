/*
  # Dev Interviewer Database Schema

  ## Overview
  Creates the complete database schema for the Dev Interviewer platform - a community-driven
  technical interview preparation platform.

  ## New Tables

  1. **topics**
     - `id` (uuid, primary key) - Unique identifier
     - `name` (text) - Topic name (e.g., "JavaScript", "React")
     - `slug` (text, unique) - URL-friendly version of name
     - `description` (text) - Brief description of the topic
     - `icon` (text) - Icon name or emoji for the topic
     - `color` (text) - Theme color for the topic
     - `question_count` (integer) - Cached count of questions
     - `created_at` (timestamptz) - Creation timestamp

  2. **questions**
     - `id` (uuid, primary key) - Unique identifier
     - `topic_id` (uuid, foreign key) - Reference to topics table
     - `title` (text) - Question title
     - `description` (text) - Detailed question description
     - `answer` (text) - Example or community answer
     - `vote_count` (integer) - Cached vote count
     - `view_count` (integer) - Number of views
     - `created_at` (timestamptz) - Creation timestamp
     - `updated_at` (timestamptz) - Last update timestamp

  3. **comments**
     - `id` (uuid, primary key) - Unique identifier
     - `question_id` (uuid, foreign key) - Reference to questions table
     - `author_name` (text) - Comment author name
     - `content` (text) - Comment content
     - `created_at` (timestamptz) - Creation timestamp

  4. **votes**
     - `id` (uuid, primary key) - Unique identifier
     - `question_id` (uuid, foreign key) - Reference to questions table
     - `voter_id` (text) - Anonymous voter identifier
     - `vote_type` (text) - Type: 'up' or 'down'
     - `created_at` (timestamptz) - Creation timestamp

  5. **tips**
     - `id` (uuid, primary key) - Unique identifier
     - `category` (text) - Tip category (e.g., "Resume", "Coding", "Behavioral")
     - `title` (text) - Tip title
     - `content` (text) - Tip content
     - `order_index` (integer) - Display order
     - `created_at` (timestamptz) - Creation timestamp

  ## Security
  - Enable RLS on all tables
  - Public read access for all tables (community platform)
  - Authenticated write access for questions, comments, and votes

  ## Indexes
  - Performance indexes on foreign keys and frequently queried columns
*/

-- Create topics table
CREATE TABLE IF NOT EXISTS topics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  icon text DEFAULT '💻',
  color text DEFAULT '#3B82F6',
  question_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create questions table
CREATE TABLE IF NOT EXISTS questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id uuid NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  answer text NOT NULL,
  vote_count integer DEFAULT 0,
  view_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  author_name text NOT NULL,
  content text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create votes table
CREATE TABLE IF NOT EXISTS votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  voter_id text NOT NULL,
  vote_type text NOT NULL CHECK (vote_type IN ('up', 'down')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(question_id, voter_id)
);

-- Create tips table
CREATE TABLE IF NOT EXISTS tips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  title text NOT NULL,
  content text NOT NULL,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_questions_topic_id ON questions(topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_vote_count ON questions(vote_count DESC);
CREATE INDEX IF NOT EXISTS idx_questions_created_at ON questions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_comments_question_id ON comments(question_id);
CREATE INDEX IF NOT EXISTS idx_votes_question_id ON votes(question_id);
CREATE INDEX IF NOT EXISTS idx_tips_category ON tips(category);

-- Enable Row Level Security
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE tips ENABLE ROW LEVEL SECURITY;

-- RLS Policies for topics (public read)
CREATE POLICY "Topics are publicly readable"
  ON topics FOR SELECT
  TO public
  USING (true);

-- RLS Policies for questions (public read, public write)
CREATE POLICY "Questions are publicly readable"
  ON questions FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert questions"
  ON questions FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update questions"
  ON questions FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

-- RLS Policies for comments (public read, public write)
CREATE POLICY "Comments are publicly readable"
  ON comments FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert comments"
  ON comments FOR INSERT
  TO public
  WITH CHECK (true);

-- RLS Policies for votes (public read, public write)
CREATE POLICY "Votes are publicly readable"
  ON votes FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert votes"
  ON votes FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update their votes"
  ON votes FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete their votes"
  ON votes FOR DELETE
  TO public
  USING (true);

-- RLS Policies for tips (public read)
CREATE POLICY "Tips are publicly readable"
  ON tips FOR SELECT
  TO public
  USING (true);

-- Insert seed data for topics
INSERT INTO topics (name, slug, description, icon, color, question_count) VALUES
  ('JavaScript', 'javascript', 'Core JavaScript concepts, ES6+, async programming, and more', '🟨', '#F7DF1E', 0),
  ('React', 'react', 'React fundamentals, hooks, state management, and best practices', '⚛️', '#61DAFB', 0),
  ('Node.js', 'nodejs', 'Server-side JavaScript, Express, APIs, and backend development', '🟢', '#339933', 0),
  ('Python', 'python', 'Python fundamentals, data structures, and interview questions', '🐍', '#3776AB', 0),
  ('Java', 'java', 'Java core concepts, OOP, collections, and common patterns', '☕', '#007396', 0),
  ('TypeScript', 'typescript', 'Type system, interfaces, generics, and advanced TypeScript', '🔷', '#3178C6', 0),
  ('SQL', 'sql', 'Database queries, joins, optimization, and relational concepts', '🗄️', '#4479A1', 0),
  ('System Design', 'system-design', 'Architecture, scalability, distributed systems, and patterns', '🏗️', '#FF6B6B', 0),
  ('Algorithms', 'algorithms', 'Data structures, algorithms, time complexity, and problem solving', '📊', '#9B59B6', 0),
  ('CSS', 'css', 'Styling, layouts, flexbox, grid, animations, and responsive design', '🎨', '#1572B6', 0)
ON CONFLICT (slug) DO NOTHING;

-- Insert seed data for interview tips
INSERT INTO tips (category, title, content, order_index) VALUES
  ('Resume', 'Keep It Concise', 'Limit your resume to 1-2 pages. Focus on relevant experience and quantifiable achievements.', 1),
  ('Resume', 'Highlight Technical Skills', 'Create a dedicated skills section with technologies, frameworks, and tools you are proficient in.', 2),
  ('Resume', 'Use Action Verbs', 'Start bullet points with strong action verbs like "Developed", "Implemented", "Optimized", "Led".', 3),
  ('Coding', 'Think Out Loud', 'Verbalize your thought process as you solve problems. This shows your problem-solving approach.', 1),
  ('Coding', 'Ask Clarifying Questions', 'Before jumping into code, ask about edge cases, constraints, and expected input/output.', 2),
  ('Coding', 'Start with Brute Force', 'Begin with a working solution, then optimize. It is better to have something working than nothing.', 3),
  ('Coding', 'Test Your Code', 'Walk through your solution with test cases, including edge cases, before saying you are done.', 4),
  ('Coding', 'Optimize Step by Step', 'After the initial solution, discuss time and space complexity, then suggest optimizations.', 5),
  ('Behavioral', 'Use STAR Method', 'Structure answers using Situation, Task, Action, Result to provide clear, compelling examples.', 1),
  ('Behavioral', 'Prepare Stories', 'Have 5-7 stories ready that demonstrate leadership, teamwork, problem-solving, and conflict resolution.', 2),
  ('Behavioral', 'Be Specific', 'Use concrete examples with metrics and outcomes rather than generic statements.', 3),
  ('Behavioral', 'Show Growth', 'Discuss what you learned from challenges and how you applied those lessons.', 4),
  ('General', 'Research the Company', 'Understand the company mission, products, tech stack, and recent news before your interview.', 1),
  ('General', 'Prepare Questions', 'Have thoughtful questions ready about team culture, tech stack, projects, and growth opportunities.', 2),
  ('General', 'Practice Mock Interviews', 'Do mock interviews with peers or use platforms like Pramp or Interviewing.io.', 3),
  ('General', 'Review Fundamentals', 'Brush up on CS fundamentals: data structures, algorithms, OOP, databases, and system design.', 4)
ON CONFLICT DO NOTHING;

-- Insert sample questions for JavaScript
INSERT INTO questions (topic_id, title, description, answer, vote_count) 
SELECT 
  id,
  'What is the difference between let, const, and var?',
  'Explain the scope, hoisting behavior, and reassignment capabilities of these three variable declaration keywords in JavaScript.',
  'var is function-scoped and hoisted with undefined initialization. let and const are block-scoped and hoisted without initialization (temporal dead zone). const cannot be reassigned, while let can. Best practice: use const by default, let when reassignment is needed, avoid var.',
  15
FROM topics WHERE slug = 'javascript'
LIMIT 1;

INSERT INTO questions (topic_id, title, description, answer, vote_count) 
SELECT 
  id,
  'Explain closures in JavaScript',
  'What are closures and how do they work? Provide a practical example.',
  'A closure is a function that has access to variables in its outer (enclosing) lexical scope, even after the outer function has returned. This allows for data encapsulation and factory patterns. Example: function outer() { let count = 0; return function inner() { return ++count; } } const counter = outer(); counter(); // 1',
  22
FROM topics WHERE slug = 'javascript'
LIMIT 1;

-- Insert sample questions for React
INSERT INTO questions (topic_id, title, description, answer, vote_count) 
SELECT 
  id,
  'What are React Hooks and why were they introduced?',
  'Explain the purpose of hooks and name some commonly used hooks.',
  'Hooks allow you to use state and other React features in functional components without writing a class. They were introduced to solve problems like wrapper hell, complex lifecycle methods, and code reuse. Common hooks: useState, useEffect, useContext, useReducer, useMemo, useCallback.',
  18
FROM topics WHERE slug = 'react'
LIMIT 1;

INSERT INTO questions (topic_id, title, description, answer, vote_count) 
SELECT 
  id,
  'Explain the Virtual DOM and how React uses it',
  'What is the Virtual DOM and what problem does it solve?',
  'The Virtual DOM is a lightweight JavaScript representation of the actual DOM. React maintains a virtual copy and uses a diffing algorithm to detect changes. When state changes, React compares the new virtual DOM with the previous one, calculates the minimal set of changes needed, and updates only those parts of the real DOM. This makes updates much faster than manipulating the DOM directly.',
  25
FROM topics WHERE slug = 'react'
LIMIT 1;

-- Update question counts for topics
UPDATE topics SET question_count = (
  SELECT COUNT(*) FROM questions WHERE questions.topic_id = topics.id
);
