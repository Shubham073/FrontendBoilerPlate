import { configureStore } from '@reduxjs/toolkit';
import { describe, expect, it, vi } from 'vitest';
import { usersReducer } from '../slices/usersSlice';
import { fetchUsers } from './usersThunks';
import { usersApi } from '../../services/usersApi';
import type { User } from '../../types/user';

vi.mock('../../services/usersApi', () => ({
  usersApi: {
    getUsers: vi.fn(),
  },
}));

describe('fetchUsers thunk', () => {
  it('stores users after successful request', async () => {
    const fakeUsers: User[] = [
      {
        id: 1,
        name: 'Ada Lovelace',
        username: 'ada',
        email: 'ada@example.com',
        phone: '123456789',
        website: 'example.com',
      },
    ];

    vi.mocked(usersApi.getUsers).mockResolvedValueOnce(fakeUsers);

    const store = configureStore({ reducer: { users: usersReducer } });
    await store.dispatch(fetchUsers());

    const state = store.getState().users;
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
    expect(state.data).toEqual(fakeUsers);
  });

  it('stores error on failed request', async () => {
    vi.mocked(usersApi.getUsers).mockRejectedValueOnce(new Error('Network failed'));

    const store = configureStore({ reducer: { users: usersReducer } });
    await store.dispatch(fetchUsers());

    const state = store.getState().users;
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Network failed');
  });
});
