import { describe, expect, it } from 'vitest';
import { authReducer, logout, setToken } from './authSlice';

describe('authSlice', () => {
  it('stores token with setToken', () => {
    const state = authReducer(
      {
        token: null,
        displayName: null,
        role: null,
        userId: null,
        loading: false,
        error: null,
      },
      setToken('abc-token'),
    );

    expect(state.token).toBe('abc-token');
  });

  it('clears token on logout', () => {
    const state = authReducer(
      {
        token: 'abc-token',
        displayName: 'Admin',
        role: null,
        userId: null,
        loading: false,
        error: null,
      },
      logout(),
    );

    expect(state.token).toBeNull();
    expect(state.displayName).toBeNull();
  });
});
