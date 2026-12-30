import Chip, { type ChipProps } from '@mui/material/Chip';
import type { ShipmentPriority } from '@/interface';

const COLORS: Record<ShipmentPriority, ChipProps['color']> = {
  Standard: 'default',
  Express: 'warning',
  Fragile: 'error',
};

export function PriorityChip({ priority }: { priority: ShipmentPriority }) {
  return <Chip label={priority} size="small" variant="outlined" color={COLORS[priority]} />;
}
