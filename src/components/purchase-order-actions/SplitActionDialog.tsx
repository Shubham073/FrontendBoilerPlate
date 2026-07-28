import { useMemo } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
} from '@mui/material';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';

export interface SplitRowInput {
  quantity: string;
  deliveryDate: string;
}

interface SplitActionDialogProps {
  open: boolean;
  rows: SplitRowInput[];
  notes: string;
  loading: boolean;
  onChangeRow: (index: number, next: SplitRowInput) => void;
  onAddRow: () => void;
  onRemoveRow: (index: number) => void;
  onNotesChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

export function SplitActionDialog({
  open,
  rows,
  notes,
  loading,
  onChangeRow,
  onAddRow,
  onRemoveRow,
  onNotesChange,
  onClose,
  onSubmit,
}: SplitActionDialogProps) {
  const canSubmit = useMemo(
    () => rows.every((row) => row.quantity.trim() && row.deliveryDate.trim()),
    [rows],
  );

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Split Line Item</DialogTitle>
      <DialogContent>
        <Stack spacing={1.25} sx={{ mt: 0.5 }}>
          {rows.map((row, index) => (
            <Stack
              key={`${index}-${row.quantity}-${row.deliveryDate}`}
              direction="row"
              spacing={1.25}
            >
              <TextField
                label="Quantity"
                value={row.quantity}
                onChange={(event) =>
                  onChangeRow(index, {
                    ...row,
                    quantity: event.target.value,
                  })
                }
                fullWidth
              />
              <TextField
                label="Delivery Date"
                type="date"
                value={row.deliveryDate}
                onChange={(event) =>
                  onChangeRow(index, {
                    ...row,
                    deliveryDate: event.target.value,
                  })
                }
                slotProps={{ inputLabel: { shrink: true } }}
                fullWidth
              />
              <IconButton onClick={() => onRemoveRow(index)} disabled={rows.length === 1}>
                <DeleteOutlineOutlinedIcon />
              </IconButton>
            </Stack>
          ))}
          <Button
            onClick={onAddRow}
            startIcon={<AddCircleOutlineOutlinedIcon />}
            sx={{ alignSelf: 'flex-start' }}
          >
            Add split row
          </Button>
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
        <Button onClick={onSubmit} disabled={loading || !canSubmit} variant="contained">
          {loading ? 'Saving...' : 'Apply'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
