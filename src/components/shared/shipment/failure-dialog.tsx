import { useState, type SubmitEvent } from 'react';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { FAILURE_REASONS } from '@/data/shipment-options';
import { failureNoteSchema, NOTE_MAX_LENGTH } from '@/lib/schemas';

interface FailureDialogProps {
  trackingId: string;
  onClose: () => void;
  onSave: (note: string) => void;
}

export const FailureDialog = ({ trackingId, onClose, onSave }: FailureDialogProps) => {
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = failureNoteSchema.safeParse(note);
    if (result.success) onSave(result.data);
    else setError(result.error.issues[0].message);
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle>Report failed delivery ({trackingId})</DialogTitle>
        <DialogContent>
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mb: 2 }}>
            {FAILURE_REASONS.map((reason) => (
              <Chip
                key={reason}
                label={reason}
                variant="outlined"
                onClick={() => {
                  setNote(reason);
                  setError('');
                }}
              />
            ))}
          </Stack>
          <TextField
            label="Reason"
            autoFocus
            fullWidth
            multiline
            minRows={2}
            value={note}
            onChange={(event) => {
              setNote(event.target.value);
              setError('');
            }}
            error={Boolean(error)}
            helperText={error || `${note.length}/${NOTE_MAX_LENGTH}`}
            slotProps={{ htmlInput: { maxLength: NOTE_MAX_LENGTH } }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" color="error">
            Save as failed
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
