import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';

interface UploadDocumentActionDialogProps {
  open: boolean;
  comments: string;
  loading: boolean;
  fileName: string;
  onFileChange: (file: File | null) => void;
  onCommentsChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

export function UploadDocumentActionDialog({
  open,
  comments,
  loading,
  fileName,
  onFileChange,
  onCommentsChange,
  onClose,
  onSubmit,
}: UploadDocumentActionDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Upload Document</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 0.5 }}>
          <Button variant="outlined" component="label">
            {fileName || 'Choose file'}
            <input
              hidden
              type="file"
              onChange={(event) => onFileChange(event.target.files?.item(0) ?? null)}
            />
          </Button>
          <TextField
            label="Comments"
            value={comments}
            onChange={(event) => onCommentsChange(event.target.value)}
            multiline
            minRows={2}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onSubmit} disabled={loading || !fileName} variant="contained">
          {loading ? 'Uploading...' : 'Upload'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
