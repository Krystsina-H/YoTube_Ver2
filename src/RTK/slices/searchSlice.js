import { createSlice } from '@reduxjs/toolkit';
import { clearUser } from './authSlice.js';

const storedQueries = localStorage.getItem('savedQueries');

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    items: [],
    query: '',
    savedQueries: storedQueries ? JSON.parse(storedQueries) : [],
  },
  reducers: {
    setVideos(state, action) {
      state.items = action.payload.items;
      state.query = action.payload.query;
    },
    addSavedQuery(state, action) {
      state.savedQueries.push(action.payload);
    },
    updateSavedQuery(state, action) {
      const { id, ownerEmail } = action.payload;
      const index = state.savedQueries.findIndex(
        (item) => item.id === id && item.ownerEmail === ownerEmail,
      );

      if (index !== -1) {
        state.savedQueries[index] = action.payload;
      }
    },
    removeSavedQuery(state, action) {
      state.savedQueries = state.savedQueries.filter(
        (item) => item.id !== action.payload,
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(clearUser, (state) => {
      state.items = [];
      state.query = '';
    });
  },
});

export const { setVideos, addSavedQuery, updateSavedQuery, removeSavedQuery } =
  searchSlice.actions;
export default searchSlice.reducer;
