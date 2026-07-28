import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';

interface ProposeChangeDialogProps {
  open: boolean;
  quantity: string;
  unitPrice: string;
  deliveryDate: string;
  notes: string;
  loading: boolean;
  onQuantityChange: (value: string) => void;
  onUnitPriceChange: (value: string) => void;
  onDeliveryDateChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

export function ProposeChangeDialog({
  open,
  quantity,
  unitPrice,
  deliveryDate,
  notes,
  loading,
  onQuantityChange,
  onUnitPriceChange,
  onDeliveryDateChange,
  onNotesChange,
  onClose,
  onSubmit,
}: ProposeChangeDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Propose Change</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 0.5 }}>
          <TextField
            label="Proposed Quantity"
            value={quantity}
            onChange={(event) => onQuantityChange(event.target.value)}
          />
          <TextField
            label="Proposed Unit Price"
            value={unitPrice}
            onChange={(event) => onUnitPriceChange(event.target.value)}
          />
          <TextField
            label="Proposed Delivery Date"
            type="date"
            value={deliveryDate}
            onChange={(event) => onDeliveryDateChange(event.target.value)}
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
        <Button onClick={onSubmit} disabled={loading} variant="contained">
          {loading ? 'Saving...' : 'Apply'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
