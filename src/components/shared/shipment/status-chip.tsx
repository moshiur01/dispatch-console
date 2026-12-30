import Chip from '@mui/material/Chip';
import { STATUS_COLORS } from '@/data/shipment-styles';
import type { ShipmentStatus } from '@/interface';

export const StatusChip = ({ status }: { status: ShipmentStatus }) => {
  return (
    <Chip
      label={status}
      size="small"
      sx={{
        color: STATUS_COLORS[status],
        bgcolor: 'color-mix(in srgb, currentColor 10%, transparent)',
        fontWeight: 500,
        '&::before': {
          content: '""',
          width: 6,
          height: 6,
          ml: 1,
          mr: -0.25,
          borderRadius: '50%',
          bgcolor: 'currentColor',
        },
      }}
    />
  );
};
