import { Alert, Box, Button, Container, Paper, Stack, Typography } from '@mui/material';
import { Component, type ErrorInfo, type PropsWithChildren, type ReactNode } from 'react';

type ErrorBoundaryProps = PropsWithChildren<{
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}>;

type ErrorBoundaryState = {
  hasError: boolean;
  error: Error | null;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.props.onError?.(error, errorInfo);
    console.error('Unhandled UI error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const errorMessage =
        this.state.error?.message ?? 'Something went wrong while rendering this view.';

      return (
        <Container maxWidth="sm" sx={{ py: 8 }}>
          <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, borderRadius: 3 }}>
            <Stack spacing={2}>
              <Alert severity="error">We hit an unexpected issue while rendering this page.</Alert>
              <Typography variant="h6">Something went wrong</Typography>
              <Typography color="text.secondary">{errorMessage}</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                <Button variant="contained" onClick={this.handleRetry}>
                  Try again
                </Button>
                <Button variant="outlined" onClick={() => window.location.assign('/')}>
                  Go home
                </Button>
              </Box>
            </Stack>
          </Paper>
        </Container>
      );
    }

    return this.props.children;
  }
}
