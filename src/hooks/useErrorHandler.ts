import { useCallback } from 'react';

// Can be used later to handle errors in a consistent way across the app, e.g. in async thunks or event handlers.
export function useErrorHandler() {
  return useCallback((error: unknown, fallbackMessage = 'Something went wrong.') => {
    const message = error instanceof Error ? error.message : fallbackMessage;

    if (import.meta.env.DEV) {
      console.error(message, error);
    }

    return message;
  }, []);
}
