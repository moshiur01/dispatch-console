import { useDeferredValue } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useAppDispatch, useAppSelector } from '@/hooks/use-store';
import { selectFilteredShipments } from '@/store/filters/filters-selectors';
import { filtersCleared } from '@/store/filters/filters-slice';
import { selectAllShipments } from '@/store/shipments/shipments-selectors';
import { ShipmentRow } from './shipment-row';
import { StatusFilter } from './status-filter';
import { TableFrame } from './table-frame';
import { TableToolbar } from './table-toolbar';

export const ShipmentTable = () => {
  const dispatch = useAppDispatch();
  // The table may follow a moment later, so a card dropped on the board lands without a delay.
  const shipments = useDeferredValue(useAppSelector(selectFilteredShipments));
  const total = useAppSelector(selectAllShipments).length;

  return (
    // The minimum height keeps the page from jumping while a search shortens the table.
    <Paper id="shipments" component="section" aria-label="All shipments" sx={{ minHeight: 640 }}>
      <Box sx={{ p: 2 }}>
        <Typography variant="h2">All shipments</Typography>
        <Typography variant="body2" color="textSecondary" role="status" sx={{ mb: 2 }}>
          Showing {shipments.length} of {total}
        </Typography>
        <Stack
          direction={{ xs: 'column', xl: 'row' }}
          sx={{ gap: 1.5, justifyContent: 'space-between' }}
        >
          <StatusFilter />
          <TableToolbar />
        </Stack>
      </Box>

      {shipments.length === 0 ? (
        <Box sx={{ p: 6, textAlign: 'center', borderTop: '1px solid', borderColor: 'divider' }}>
          <Typography sx={{ mb: 1 }}>No shipments match these filters.</Typography>
          <Button onClick={() => dispatch(filtersCleared())}>Clear filters</Button>
        </Box>
      ) : (
        <TableFrame>
          {shipments.map((shipment) => (
            <ShipmentRow key={shipment.trackingId} shipment={shipment} />
          ))}
        </TableFrame>
      )}
    </Paper>
  );
};
