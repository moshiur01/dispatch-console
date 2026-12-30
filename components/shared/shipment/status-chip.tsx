import Chip from '@mui/material/Chip';
import type { ShipmentStatus } from '@/interface';

const COLORS: Record<ShipmentStatus, string> = {
  Unassigned: 'text.secondary',
  'Out for Delivery': 'info.main',
  Delivered: 'success.main',
  Failed: 'error.main',
};

export function StatusChip({ status }: { status: ShipmentStatus }) {
  return (
    <Chip
      label={status}
      size="small"
      sx={{
        color: COLORS[status],
        bgcolor: 'color-mix(in srgb, currentColor 10%, transparent)',
        fontWeight: 600,
      }}
    />
  );
}
