import CheckCircleIcon from '@mui/icons-material/CheckCircleOutlined';
import FailedIcon from '@mui/icons-material/HighlightOffOutlined';
import InventoryIcon from '@mui/icons-material/Inventory2Outlined';
import LocalShippingIcon from '@mui/icons-material/LocalShippingOutlined';
import PendingIcon from '@mui/icons-material/PendingActionsOutlined';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { STATUS_COLORS } from '@/data/shipment-styles';
import { useAppDispatch, useAppSelector } from '@/hooks/use-store';
import type { ShipmentStatus } from '@/interface';
import { formatCompactCurrency, formatCurrency } from '@/lib/format';
import { selectFilters } from '@/store/filters/filters-selectors';
import { filtersChanged } from '@/store/filters/filters-slice';
import { selectAllShipments } from '@/store/shipments/shipments-selectors';
import { SUMMARY_GRID } from './summary-grid';

const CARDS: { label: string; status: ShipmentStatus | null; icon: typeof InventoryIcon }[] = [
  { label: 'All parcels', status: null, icon: InventoryIcon },
  { label: 'Waiting', status: 'Unassigned', icon: PendingIcon },
  { label: 'On the road', status: 'Out for Delivery', icon: LocalShippingIcon },
  { label: 'Delivered', status: 'Delivered', icon: CheckCircleIcon },
  { label: 'Failed', status: 'Failed', icon: FailedIcon },
];

/** Parcels and cash on delivery by status. A card opens the table with only its own shipments. */
export const SummaryCards = () => {
  const dispatch = useAppDispatch();
  const shipments = useAppSelector(selectAllShipments);
  const { statuses } = useAppSelector(selectFilters);

  return (
    <Box sx={SUMMARY_GRID}>
      {CARDS.map(({ label, status, icon: Icon }) => {
        const own = status ? shipments.filter((item) => item.status === status) : shipments;
        const cod = own.reduce((total, { codAmount }) => total + codAmount, 0);
        const share = shipments.length ? Math.round((own.length / shipments.length) * 100) : 0;
        const isActive = status
          ? statuses.length === 1 && statuses[0] === status
          : statuses.length === 0;
        const color = status ? STATUS_COLORS[status] : 'primary.main';

        return (
          <ButtonBase
            key={label}
            component="a"
            href="#shipments"
            aria-current={isActive ? 'true' : undefined}
            aria-label={`${label}: ${own.length} parcels, ${formatCurrency(cod)} cash on delivery, ${share}% of all. Show in the table`}
            onClick={() => dispatch(filtersChanged({ statuses: status ? [status] : [] }))}
            sx={{
              display: 'block',
              p: 2,
              textAlign: 'left',
              borderRadius: 1,
              border: '1px solid',
              borderColor: isActive ? 'primary.main' : 'divider',
              bgcolor: 'background.paper',
              boxShadow: '0 1px 3px rgba(16, 60, 40, 0.07)',
              transition: 'border-color 150ms',
              '&:hover': { borderColor: 'primary.main' },
              '&.Mui-focusVisible': {
                outline: '2px solid',
                outlineColor: 'primary.main',
                outlineOffset: 2,
              },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <Icon sx={{ fontSize: 20, color }} />
              <Typography variant="body2" noWrap sx={{ fontWeight: 500 }}>
                {label}{' '}
                <Box component="span" sx={{ color }}>
                  ({own.length})
                </Box>
              </Typography>
            </Box>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: '1.5rem', md: '1.2rem', lg: '1.375rem', xl: '1.5rem' },
                  fontWeight: 600,
                  lineHeight: '32px',
                }}
              >
                {formatCompactCurrency(cod)}
              </Typography>
              <Chip
                label={`${share}%`}
                size="small"
                sx={{
                  fontWeight: 500,
                  color,
                  bgcolor: 'color-mix(in srgb, currentColor 10%, transparent)',
                }}
              />
            </Box>
          </ButtonBase>
        );
      })}
    </Box>
  );
};
