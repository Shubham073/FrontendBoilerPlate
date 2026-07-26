import { describe, expect, it } from 'vitest';
import { setSidebarOpen, toggleSidebar, uiReducer } from './uiSlice';

describe('uiSlice', () => {
  it('toggles the sidebar', () => {
    const state = uiReducer({ sidebarOpen: false }, toggleSidebar());
    expect(state.sidebarOpen).toBe(true);
  });

  it('sets explicit sidebar state', () => {
    const state = uiReducer({ sidebarOpen: false }, setSidebarOpen(true));
    expect(state.sidebarOpen).toBe(true);
  });
});
