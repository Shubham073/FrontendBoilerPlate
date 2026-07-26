import { createAsyncThunk } from '@reduxjs/toolkit';
import type { User } from '../../types/user';
import { usersApi } from '../../services/usersApi';

export const fetchUsers = createAsyncThunk<User[], void, { rejectValue: string }>(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      return await usersApi.getUsers();
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }

      return rejectWithValue('Unexpected error while fetching users.');
    }
  },
);
