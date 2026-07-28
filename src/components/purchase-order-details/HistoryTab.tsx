import { Paper, Stack, Typography } from '@mui/material';
import type { PurchaseOrderHistory } from '../../types/purchaseOrder';

interface HistoryTabProps {
  rows: PurchaseOrderHistory[];
}

const formatDateTime = (value: string): string => {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleString();
};

export function HistoryTab({ rows }: HistoryTabProps) {
  if (rows.length === 0) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography color="text.secondary">No history available.</Typography>
      </Paper>
    );
  }

  return (
    <Stack spacing={1.25}>
      {rows.map((row, index) => (
        <Paper key={`${row.timestamp}-${index}`} sx={{ p: 2 }}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{ justifyContent: 'space-between' }}
          >
            <Typography sx={{ fontWeight: 700 }}>{row.action}</Typography>
            <Typography color="text.secondary">{formatDateTime(row.timestamp)}</Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {row.actor_role} ({row.actor_id})
          </Typography>
          {row.notes ? (
            <Typography variant="body2" sx={{ mt: 1 }}>
              {row.notes}
            </Typography>
          ) : null}
        </Paper>
      ))}
    </Stack>
  );
}
