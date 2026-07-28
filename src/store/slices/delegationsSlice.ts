import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Delegation } from '../../types/delegation';
import { createDelegation, deleteDelegation, fetchDelegations } from '../thunks/delegationsThunks';

interface DelegationsState {
  data: Delegation[];
  loading: boolean;
  submitting: boolean;
  error: string | null;
  successMessage: string | null;
  rowCount: number;
  page: number;
  pageSize: number;
  status: string;
  search: string;
}

const initialState: DelegationsState = {
  data: [],
  loading: false,
  submitting: false,
  error: null,
  successMessage: null,
  rowCount: 0,
  page: 0,
  pageSize: 20,
  status: '',
  search: '',
};

const delegationsSlice = createSlice({
  name: 'delegations',
  initialState,
  reducers: {
    setDelegationsPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setDelegationsPageSize: (state, action: PayloadAction<number>) => {
      state.pageSize = action.payload;
      state.page = 0;
    },
    setDelegationsStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
      state.page = 0;
    },
    setDelegationsSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 0;
    },
    clearDelegationsMessage: (state) => {
      state.successMessage = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDelegations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDelegations.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.rowCount = action.payload.total;
      })
      .addCase(fetchDelegations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to load delegations.';
      })
      .addCase(createDelegation.pending, (state) => {
        state.submitting = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(createDelegation.fulfilled, (state, action) => {
        state.submitting = false;
        state.successMessage = 'Delegation created successfully.';
        state.data = [action.payload, ...state.data];
        state.rowCount += 1;
      })
      .addCase(createDelegation.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload ?? 'Failed to create delegation.';
      })
      .addCase(deleteDelegation.pending, (state) => {
        state.submitting = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(deleteDelegation.fulfilled, (state, action) => {
        state.submitting = false;
        state.successMessage = 'Delegation removed successfully.';
        state.data = state.data.filter((item) => item.id !== action.payload);
        state.rowCount = Math.max(0, state.rowCount - 1);
      })
      .addCase(deleteDelegation.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload ?? 'Failed to remove delegation.';
      });
  },
});

export const {
  setDelegationsPage,
  setDelegationsPageSize,
  setDelegationsStatus,
  setDelegationsSearch,
  clearDelegationsMessage,
} = delegationsSlice.actions;

export const delegationsReducer = delegationsSlice.reducer;
