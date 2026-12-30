import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { DispatchBoard } from '@/components/admin/board/dispatch-board';
import { ShipmentTable } from '@/components/admin/table/shipment-table';

export default function AdminPage() {
  return (
    <Stack spacing={2.5}>
      <Typography variant="h1">Dispatch board</Typography>
      <DispatchBoard />
      <ShipmentTable />
    </Stack>
  );
}
