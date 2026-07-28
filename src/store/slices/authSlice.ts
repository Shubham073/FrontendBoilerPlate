import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { authApi } from '../../services/authApi';
import {
  AUTH_ROLE_STORAGE_KEY,
  AUTH_TOKEN_STORAGE_KEY,
  AUTH_USER_ID_STORAGE_KEY,
  AUTH_USER_STORAGE_KEY,
} from '../../utils/constants';
import { storage } from '../../utils/storage';
import type { UserRole } from '../../types/auth';

interface AuthState {
  token: string | null;
  displayName: string | null;
  role: UserRole | null;
  userId: string | null;
  loading: boolean;
  error: string | null;
}

interface LoginPayload {
  mode: 'procurement' | 'supplier';
  email: string;
  password?: string;
}

const initialState: AuthState = {
  token: storage.get<string | null>(AUTH_TOKEN_STORAGE_KEY, null),
  displayName: storage.get<string | null>(AUTH_USER_STORAGE_KEY, null),
  role: storage.get<UserRole | null>(AUTH_ROLE_STORAGE_KEY, null),
  userId: storage.get<string | null>(AUTH_USER_ID_STORAGE_KEY, null),
  loading: false,
  error: null,
};

export const login = createAsyncThunk<
  { token: string; displayName: string; role: UserRole; userId: string },
  LoginPayload,
  { rejectValue: string }
>('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const response = await authApi.login(payload);

    return {
      token: response.accessToken,
      displayName: response.displayName,
      role: response.role,
      userId: response.userId,
    };
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue('Login failed.');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.displayName = null;
      state.role = null;
      state.userId = null;
      state.error = null;
      storage.set(AUTH_TOKEN_STORAGE_KEY, null);
      storage.set(AUTH_USER_STORAGE_KEY, null);
      storage.set(AUTH_ROLE_STORAGE_KEY, null);
      storage.set(AUTH_USER_ID_STORAGE_KEY, null);
    },
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
      storage.set(AUTH_TOKEN_STORAGE_KEY, action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.displayName = action.payload.displayName;
        state.role = action.payload.role;
        state.userId = action.payload.userId;
        storage.set(AUTH_TOKEN_STORAGE_KEY, action.payload.token);
        storage.set(AUTH_USER_STORAGE_KEY, action.payload.displayName);
        storage.set(AUTH_ROLE_STORAGE_KEY, action.payload.role);
        storage.set(AUTH_USER_ID_STORAGE_KEY, action.payload.userId);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Login failed.';
      });
  },
});

export const { logout, setToken } = authSlice.actions;
export const authReducer = authSlice.reducer;
