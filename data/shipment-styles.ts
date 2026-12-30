import BoltIcon from '@mui/icons-material/Bolt';
import ParcelIcon from '@mui/icons-material/Inventory2Outlined';
import FragileIcon from '@mui/icons-material/WineBarOutlined';
import type { ShipmentPriority, ShipmentStatus } from '@/interface';

export const STATUS_COLORS: Record<ShipmentStatus, string> = {
  Unassigned: 'text.secondary',
  'Out for Delivery': 'info.main',
  Delivered: 'success.main',
  Failed: 'error.main',
};

export const PRIORITY_STYLES: Record<ShipmentPriority, { color: string; icon: typeof BoltIcon }> = {
  Standard: { color: 'text.secondary', icon: ParcelIcon },
  Express: { color: 'warning.main', icon: BoltIcon },
  Fragile: { color: 'error.main', icon: FragileIcon },
};
