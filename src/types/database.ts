export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      topics: {
        Row: {
          id: string
          name: string
          slug: string
          description: string
          icon: string
          color: string
          question_count: number
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description: string
          icon?: string
          color?: string
          question_count?: number
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          description?: string
          icon?: string
          color?: string
          question_count?: number
          created_at?: string
        }
      }
      questions: {
        Row: {
          id: string
          topic_id: string
          title: string
          description: string
          answer: string
          vote_count: number
          view_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          topic_id: string
          title: string
          description: string
          answer: string
          vote_count?: number
          view_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          topic_id?: string
          title?: string
          description?: string
          answer?: string
          vote_count?: number
          view_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          question_id: string
          author_name: string
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          question_id: string
          author_name: string
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          question_id?: string
          author_name?: string
          content?: string
          created_at?: string
        }
      }
      votes: {
        Row: {
          id: string
          question_id: string
          voter_id: string
          vote_type: string
          created_at: string
        }
        Insert: {
          id?: string
          question_id: string
          voter_id: string
          vote_type: string
          created_at?: string
        }
        Update: {
          id?: string
          question_id?: string
          voter_id?: string
          vote_type?: string
          created_at?: string
        }
      }
      tips: {
        Row: {
          id: string
          category: string
          title: string
          content: string
          order_index: number
          created_at: string
        }
        Insert: {
          id?: string
          category: string
          title: string
          content: string
          order_index?: number
          created_at?: string
        }
        Update: {
          id?: string
          category?: string
          title?: string
          content?: string
          order_index?: number
          created_at?: string
        }
      }
    }
  }
}
