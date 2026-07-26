import { Paper, Stack, Typography } from '@mui/material';

export function DashboardPage() {
  return (
    <Paper sx={{ p: 3 }}>
      <Stack spacing={1}>
        <Typography variant="h4">Dashboard</Typography>
        <Typography color="text.secondary">
          This starter includes centralized theming, Redux Toolkit with thunks, Axios API utilities,
          and a responsive MUI shell.
        </Typography>
      </Stack>
    </Paper>
  );
}
