import type { ReactNode } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import { useSeedShipments } from '@/hooks/use-seed-shipments';

/** Shows the page only when shipments are ready. */
export function ShipmentsGate({ children }: { children: ReactNode }) {
  const { status, error, retry } = useSeedShipments();

  if (status === 'failed') {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={retry}>
            Try again
          </Button>
        }
      >
        Shipments could not be loaded. {error}
      </Alert>
    );
  }

  if (status !== 'succeeded') {
    return (
      <Stack spacing={2} role="status" aria-label="Loading shipments">
        <Skeleton variant="rounded" height={96} />
        <Skeleton variant="rounded" height={320} />
      </Stack>
    );
  }

  return children;
}
