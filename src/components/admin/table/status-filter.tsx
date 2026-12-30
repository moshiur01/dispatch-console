import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { TINT } from '@/lib/theme';
import { SHIPMENT_STATUSES } from '@/data/shipment-options';
import { useAppDispatch, useAppSelector } from '@/hooks/use-store';
import type { ShipmentStatus } from '@/interface';
import { selectFilters } from '@/store/filters/filters-selectors';
import { filtersChanged } from '@/store/filters/filters-slice';
import { selectAllShipments, selectStatusCounts } from '@/store/shipments/shipments-selectors';

/** "All" clears the filter. The other chips switch on and off, so several can be active. */
export const StatusFilter = () => {
  const dispatch = useAppDispatch();
  const { statuses } = useAppSelector(selectFilters);
  const total = useAppSelector(selectAllShipments).length;
  const counts = useAppSelector(selectStatusCounts);

  const toggle = (status: ShipmentStatus) => {
    const next = statuses.includes(status)
      ? statuses.filter((selected) => selected !== status)
      : [...statuses, status];
    dispatch(filtersChanged({ statuses: next }));
  };

  const chips = [
    {
      label: `All (${total})`,
      isActive: statuses.length === 0,
      onClick: () => dispatch(filtersChanged({ statuses: [] })),
    },
    ...SHIPMENT_STATUSES.map((status) => ({
      label: `${status} (${counts[status]})`,
      isActive: statuses.includes(status),
      onClick: () => toggle(status),
    })),
  ];

  return (
    <Stack
      direction="row"
      role="group"
      aria-label="Filter by status"
      sx={{ flexWrap: 'wrap', gap: 1 }}
    >
      {chips.map(({ label, isActive, onClick }) => (
        <Chip
          key={label}
          label={label}
          variant="outlined"
          color={isActive ? 'primary' : 'default'}
          aria-pressed={isActive}
          onClick={onClick}
          sx={{ height: 40, fontWeight: 500, bgcolor: isActive ? TINT.hover : 'transparent' }}
        />
      ))}
    </Stack>
  );
};
