import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';

interface ConcessionActionDialogProps {
  open: boolean;
  reason: string;
  description: string;
  notes: string;
  loading: boolean;
  onReasonChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

export function ConcessionActionDialog({
  open,
  reason,
  description,
  notes,
  loading,
  onReasonChange,
  onDescriptionChange,
  onNotesChange,
  onClose,
  onSubmit,
}: ConcessionActionDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Raise Concession</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 0.5 }}>
          <TextField
            label="Concession Reason"
            value={reason}
            onChange={(event) => onReasonChange(event.target.value)}
          />
          <TextField
            label="Concession Description"
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
            multiline
            minRows={2}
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
        <Button onClick={onSubmit} disabled={loading || !reason.trim()} variant="contained">
          {loading ? 'Saving...' : 'Apply'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
