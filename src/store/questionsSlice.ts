import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '../lib/supabase';
import type { Question, SortOption } from '../types';

interface QuestionsState {
  questions: Question[];
  currentQuestion: Question | null;
  loading: boolean;
  error: string | null;
  sortBy: SortOption;
}

const initialState: QuestionsState = {
  questions: [],
  currentQuestion: null,
  loading: false,
  error: null,
  sortBy: 'most-voted',
};

export const fetchQuestionsByTopic = createAsyncThunk(
  'questions/fetchByTopic',
  async ({ topicId, sortBy }: { topicId: string; sortBy: SortOption }) => {
    const orderColumn = sortBy === 'most-voted' ? 'vote_count' : 'created_at';
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('topic_id', topicId)
      .order(orderColumn, { ascending: false });

    if (error) throw error;
    return data as Question[];
  }
);

export const fetchQuestionById = createAsyncThunk(
  'questions/fetchById',
  async (questionId: string) => {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .eq('id', questionId)
      .maybeSingle();

    if (error) throw error;
    if (!data) throw new Error('Question not found');
    return data as Question;
  }
);

export const searchQuestions = createAsyncThunk(
  'questions/search',
  async (searchTerm: string) => {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .or(`title.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%`)
      .order('vote_count', { ascending: false })
      .limit(20);

    if (error) throw error;
    return data as Question[];
  }
);

export const createQuestion = createAsyncThunk(
  'questions/create',
  async (question: { topic_id: string; title: string; description: string; answer: string }) => {
    const { data, error } = await supabase
      .from('questions')
      .insert(question)
      .select()
      .single();

    if (error) throw error;
    return data as Question;
  }
);

export const voteQuestion = createAsyncThunk(
  'questions/vote',
  async ({ questionId, voteType, voterId }: { questionId: string; voteType: 'up' | 'down'; voterId: string }) => {
    const { data: existingVote } = await supabase
      .from('votes')
      .select('*')
      .eq('question_id', questionId)
      .eq('voter_id', voterId)
      .maybeSingle();

    if (existingVote) {
      if (existingVote.vote_type === voteType) {
        await supabase
          .from('votes')
          .delete()
          .eq('id', existingVote.id);
      } else {
        await supabase
          .from('votes')
          .update({ vote_type: voteType })
          .eq('id', existingVote.id);
      }
    } else {
      await supabase
        .from('votes')
        .insert({ question_id: questionId, voter_id: voterId, vote_type: voteType });
    }

    const { data: votes } = await supabase
      .from('votes')
      .select('vote_type')
      .eq('question_id', questionId);

    const voteCount = votes ? votes.reduce((acc, vote) => acc + (vote.vote_type === 'up' ? 1 : -1), 0) : 0;

    await supabase
      .from('questions')
      .update({ vote_count: voteCount })
      .eq('id', questionId);

    return { questionId, voteCount };
  }
);

const questionsSlice = createSlice({
  name: 'questions',
  initialState,
  reducers: {
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    clearCurrentQuestion: (state) => {
      state.currentQuestion = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestionsByTopic.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuestionsByTopic.fulfilled, (state, action) => {
        state.loading = false;
        state.questions = action.payload;
      })
      .addCase(fetchQuestionsByTopic.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch questions';
      })
      .addCase(fetchQuestionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuestionById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentQuestion = action.payload;
      })
      .addCase(fetchQuestionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch question';
      })
      .addCase(searchQuestions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchQuestions.fulfilled, (state, action) => {
        state.loading = false;
        state.questions = action.payload;
      })
      .addCase(searchQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to search questions';
      })
      .addCase(createQuestion.fulfilled, (state, action) => {
        state.questions.unshift(action.payload);
      })
      .addCase(voteQuestion.fulfilled, (state, action) => {
        const question = state.questions.find(q => q.id === action.payload.questionId);
        if (question) {
          question.vote_count = action.payload.voteCount;
        }
        if (state.currentQuestion?.id === action.payload.questionId) {
          state.currentQuestion.vote_count = action.payload.voteCount;
        }
      });
  },
});

export const { setSortBy, clearCurrentQuestion } = questionsSlice.actions;
export default questionsSlice.reducer;
