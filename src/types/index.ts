export interface Topic {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  question_count: number;
  created_at: string;
}

export interface Question {
  id: string;
  topic_id: string;
  title: string;
  description: string;
  answer: string;
  vote_count: number;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: string;
  question_id: string;
  author_name: string;
  content: string;
  created_at: string;
}

export interface Vote {
  id: string;
  question_id: string;
  voter_id: string;
  vote_type: 'up' | 'down';
  created_at: string;
}

export interface Tip {
  id: string;
  category: string;
  title: string;
  content: string;
  order_index: number;
  created_at: string;
}

export type SortOption = 'most-voted' | 'newest';

export interface QuestionWithTopic extends Question {
  topic?: Topic;
}
