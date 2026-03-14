import { configureStore } from '@reduxjs/toolkit';
import topicsReducer from './topicsSlice';
import questionsReducer from './questionsSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    topics: topicsReducer,
    questions: questionsReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
