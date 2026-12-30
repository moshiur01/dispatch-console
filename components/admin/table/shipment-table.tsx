import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { useAppDispatch, useAppSelector } from '@/hooks/use-store';
import { selectFilteredShipments } from '@/store/filters/filters-selectors';
import { filtersCleared } from '@/store/filters/filters-slice';
import { selectAllShipments } from '@/store/shipments/shipments-selectors';
import { COLUMNS, PINNED_LEFT, PINNED_RIGHT, TABLE_WIDTH } from './columns';
import { ShipmentRow } from './shipment-row';
import { TableToolbar } from './table-toolbar';

function getPinnedStyle(index: number) {
  // Header cells sit above the pinned body cells.
  if (index === 0) return { ...PINNED_LEFT, zIndex: 3 };
  if (index === COLUMNS.length - 1) return { ...PINNED_RIGHT, zIndex: 3 };
  return { bgcolor: 'background.paper' };
}

export function ShipmentTable() {
  const dispatch = useAppDispatch();
  const shipments = useAppSelector(selectFilteredShipments);
  const total = useAppSelector(selectAllShipments).length;

  return (
    // The minimum height keeps the page from jumping while a search shortens the table.
    <Paper component="section" aria-label="All shipments" sx={{ minHeight: 640 }}>
      <Box sx={{ p: 2 }}>
        <Typography variant="h2">All shipments</Typography>
        <Typography variant="body2" color="textSecondary" role="status" sx={{ mb: 2 }}>
          Showing {shipments.length} of {total}
        </Typography>
        <TableToolbar />
      </Box>

      {shipments.length === 0 ? (
        <Box sx={{ p: 6, textAlign: 'center', borderTop: '1px solid', borderColor: 'divider' }}>
          <Typography sx={{ mb: 1 }}>No shipments match these filters.</Typography>
          <Button onClick={() => dispatch(filtersCleared())}>Clear filters</Button>
        </Box>
      ) : (
        <TableContainer sx={{ maxHeight: 640, containerType: 'inline-size' }}>
          <Table
            stickyHeader
            size="small"
            aria-label="All shipments"
            sx={{ tableLayout: 'fixed', width: '100%', minWidth: TABLE_WIDTH }}
          >
            <TableHead>
              <TableRow>
                {COLUMNS.map((column, index) => (
                  <TableCell
                    key={column.label}
                    align={'align' in column ? column.align : 'left'}
                    sx={{ width: column.width, whiteSpace: 'nowrap', ...getPinnedStyle(index) }}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {shipments.map((shipment) => (
                <ShipmentRow key={shipment.trackingId} shipment={shipment} />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
}
