import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.props.onError?.(error, errorInfo);

    if (import.meta.env.DEV) {
      console.error('Unhandled error:', error, errorInfo);
    }
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <Box
          sx={{
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            p: 3,
            bgcolor: 'background.default',
          }}
        >
          <Paper
            elevation={3}
            sx={{ maxWidth: 560, width: '100%', p: { xs: 3, sm: 4 }, borderRadius: 3 }}
          >
            <Stack spacing={2.5}>
              <Alert severity="error">
                <Typography variant="h6" sx={{ mb: 0.5 }}>
                  Something went wrong
                </Typography>
                <Typography variant="body2">
                  The app hit an unexpected error. You can try again or return to the home page.
                </Typography>
              </Alert>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                <Button variant="contained" onClick={this.reset}>
                  Try again
                </Button>
                <Button variant="outlined" onClick={() => window.location.assign('/')}>
                  Go home
                </Button>
              </Stack>

              {import.meta.env.DEV && this.state.error.stack ? (
                <Typography
                  component="pre"
                  variant="caption"
                  sx={{
                    whiteSpace: 'pre-wrap',
                    bgcolor: 'grey.100',
                    p: 1.5,
                    borderRadius: 1,
                    overflow: 'auto',
                  }}
                >
                  {this.state.error.stack}
                </Typography>
              ) : null}
            </Stack>
          </Paper>
        </Box>
      );
    }

    return this.props.children;
  }
}
