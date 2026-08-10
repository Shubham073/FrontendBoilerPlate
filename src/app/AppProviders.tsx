import { Alert, CssBaseline, Snackbar, ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
import { useEffect, useState, type PropsWithChildren } from 'react';
import { ErrorBoundary } from '../components/error-boundary/ErrorBoundary';
import { configureHttpClientAuth } from '../services/httpClient';
import { httpErrorHandler } from '../services/httpErrorHandler';
import { logout } from '../store/slices/authSlice';
import { store } from '../store/store';
import { appTheme } from '../theme/theme';

const isLikelyJwt = (token: string): boolean => token.split('.').length === 3;

export function AppProviders({ children }: PropsWithChildren) {
  const [httpError, setHttpError] = useState<string | null>(null);

  useEffect(() => {
    configureHttpClientAuth(
      () => store.getState().auth.token,
      () => {
        store.dispatch(logout());
      },
    );

    const token = store.getState().auth.token;
    if (token && !isLikelyJwt(token)) {
      store.dispatch(logout());
    }

    const unsubscribe = httpErrorHandler.subscribe((message) => {
      setHttpError(message);
    });

    return unsubscribe;
  }, []);

  return (
    <Provider store={store}>
      <ThemeProvider theme={appTheme}>
        <CssBaseline />
        <ErrorBoundary>
          {children}
          <Snackbar
            open={Boolean(httpError)}
            autoHideDuration={5000}
            onClose={() => setHttpError(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          >
            <Alert severity="error" onClose={() => setHttpError(null)} sx={{ width: '100%' }}>
              {httpError}
            </Alert>
          </Snackbar>
        </ErrorBoundary>
      </ThemeProvider>
    </Provider>
  );
}
