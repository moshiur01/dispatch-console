import type { ReactNode } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { useSeedShipments } from '@/hooks/use-seed-shipments';

interface ShipmentsGateProps {
  /** Shown while the shipments load. */
  fallback: ReactNode;
  children: ReactNode;
}

/** Shows the page only when shipments are ready. */
export const ShipmentsGate = ({ fallback, children }: ShipmentsGateProps) => {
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
      <div role="status" aria-label="Loading shipments">
        <div aria-hidden>{fallback}</div>
      </div>
    );
  }

  return children;
};
