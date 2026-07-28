import { Button, MenuItem, Paper, Stack, TextField } from '@mui/material';

interface PurchaseOrderFiltersProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onReset: () => void;
}

const STATUS_OPTIONS = [
  '',
  'CREATED',
  'IN_PROGRESS',
  'APPROVED',
  'SENT_TO_SUPPLIER',
  'IN_TRANSIT',
  'DELIVERED',
  'CANCELLED',
];

export function PurchaseOrderFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onReset,
}: PurchaseOrderFiltersProps) {
  return (
    <Paper
      sx={{
        p: 1,
        border: '1.5px solid #CFCFCF',
        borderRadius: 0,
        boxShadow: 'none',
      }}
    >
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
        <TextField
          label="Search"
          placeholder="PO number, supplier"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          size="small"
          fullWidth
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: '4px' } }}
        />
        <TextField
          label="Status"
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          select
          size="small"
          sx={{ minWidth: { xs: '100%', md: 220 } }}
        >
          {STATUS_OPTIONS.map((option) => (
            <MenuItem key={option || 'all'} value={option}>
              {option || 'All statuses'}
            </MenuItem>
          ))}
        </TextField>
        <Button variant="outlined" onClick={onReset} sx={{ minWidth: 92 }}>
          Reset
        </Button>
      </Stack>
    </Paper>
  );
}
