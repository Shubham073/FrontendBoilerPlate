import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';

interface MoveDateActionDialogProps {
  open: boolean;
  title: string;
  dateLabel: string;
  dateValue: string;
  notes: string;
  loading: boolean;
  onDateChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

export function MoveDateActionDialog({
  open,
  title,
  dateLabel,
  dateValue,
  notes,
  loading,
  onDateChange,
  onNotesChange,
  onClose,
  onSubmit,
}: MoveDateActionDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 0.5 }}>
          <TextField
            label={dateLabel}
            type="date"
            value={dateValue}
            onChange={(event) => onDateChange(event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Notes"
            value={notes}
            onChange={(event) => onNotesChange(event.target.value)}
            multiline
            minRows={2}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onSubmit} disabled={loading || !dateValue} variant="contained">
          {loading ? 'Saving...' : 'Apply'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
