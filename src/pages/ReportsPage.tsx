import { Grid, Paper, Stack, Typography } from '@mui/material';

const reportCards = [
  { title: 'Active Sessions', value: '1,248' },
  { title: 'Weekly Signups', value: '392' },
  { title: 'Error Rate', value: '0.7%' },
];

export function ReportsPage() {
  return (
    <Stack spacing={2}>
      <Typography variant="h4">Reports</Typography>
      <Grid container spacing={2}>
        {reportCards.map((card) => (
          <Grid key={card.title} size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 2 }}>
              <Typography color="text.secondary" variant="body2">
                {card.title}
              </Typography>
              <Typography variant="h5">{card.value}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
