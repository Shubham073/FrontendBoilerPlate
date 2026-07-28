import { createAsyncThunk } from '@reduxjs/toolkit';
import { delegationsApi } from '../../services/delegationsApi';
import type { Delegation, DelegationFilters } from '../../types/delegation';
import type { PaginatedResponse } from '../../types/purchaseOrder';

export const fetchDelegations = createAsyncThunk<
  PaginatedResponse<Delegation>,
  DelegationFilters,
  { rejectValue: string }
>('delegations/fetchList', async (filters, { rejectWithValue }) => {
  try {
    return await delegationsApi.getDelegations(filters);
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue('Failed to load delegations.');
  }
});

export const createDelegation = createAsyncThunk<
  Delegation,
  Partial<Delegation>,
  { rejectValue: string }
>('delegations/create', async (payload, { rejectWithValue }) => {
  try {
    return await delegationsApi.createDelegation(payload);
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue('Failed to create delegation.');
  }
});

export const deleteDelegation = createAsyncThunk<string, string, { rejectValue: string }>(
  'delegations/delete',
  async (delegationId, { rejectWithValue }) => {
    try {
      await delegationsApi.deleteDelegation(delegationId);
      return delegationId;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }

      return rejectWithValue('Failed to delete delegation.');
    }
  },
);
