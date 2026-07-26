import { FormControlLabel, Paper, Stack, Switch, Typography } from '@mui/material';

export function SettingsPage() {
  return (
    <Paper sx={{ p: 3 }}>
      <Stack spacing={2}>
        <Typography variant="h4">Settings</Typography>
        <Typography color="text.secondary">
          Add product-specific preferences and feature flags in this area.
        </Typography>
        <FormControlLabel control={<Switch defaultChecked />} label="Enable dashboard insights" />
      </Stack>
    </Paper>
  );
}
