import Chip from '@mui/material/Chip';
import { PRIORITY_STYLES } from '@/data/shipment-styles';
import type { ShipmentPriority } from '@/interface';

export const PriorityChip = ({ priority }: { priority: ShipmentPriority }) => {
  const { color, icon: Icon } = PRIORITY_STYLES[priority];

  return (
    <Chip
      label={priority}
      size="small"
      variant="outlined"
      icon={<Icon />}
      sx={{
        fontWeight: 500,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        '& .MuiChip-icon': { color, fontSize: 16, ml: 0.75, mr: -0.25 },
      }}
    />
  );
};
