import { Button, Paper, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <Paper sx={{ p: 4, textAlign: 'center' }}>
      <Stack spacing={2}>
        <Typography variant="h4">404</Typography>
        <Typography color="text.secondary">The page you requested was not found.</Typography>
        <Button component={RouterLink} to="/" variant="contained">
          Back to dashboard
        </Button>
      </Stack>
    </Paper>
  );
}
