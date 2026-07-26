import { createSlice } from '@reduxjs/toolkit';
import type { AsyncState, User } from '../../types/user';
import { fetchUsers } from '../thunks/usersThunks';

const initialState: AsyncState<User[]> = {
  data: [],
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to fetch users.';
      });
  },
});

export const usersReducer = usersSlice.reducer;
