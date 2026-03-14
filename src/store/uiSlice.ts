import { createSlice } from '@reduxjs/toolkit';

interface UiState {
  darkMode: boolean;
  searchQuery: string;
}

const initialState: UiState = {
  darkMode: localStorage.getItem('darkMode') === 'true',
  searchQuery: '',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem('darkMode', String(state.darkMode));
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { toggleDarkMode, setSearchQuery } = uiSlice.actions;
export default uiSlice.reducer;
