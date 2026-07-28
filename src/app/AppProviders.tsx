import { CssBaseline, ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
import { useEffect, type PropsWithChildren } from 'react';
import { configureHttpClientAuth } from '../services/httpClient';
import { logout } from '../store/slices/authSlice';
import { store } from '../store/store';
import { appTheme } from '../theme/theme';

const isLikelyJwt = (token: string): boolean => token.split('.').length === 3;

export function AppProviders({ children }: PropsWithChildren) {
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
  }, []);

  return (
    <Provider store={store}>
      <ThemeProvider theme={appTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </Provider>
  );
}
