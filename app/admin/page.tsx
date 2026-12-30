import Stack from '@mui/material/Stack';
import { DispatchBoard } from '@/components/admin/board/dispatch-board';
import { SummaryCards } from '@/components/admin/summary-cards';
import { ShipmentTable } from '@/components/admin/table/shipment-table';

export default function AdminPage() {
  return (
    <Stack spacing={2.5}>
      <SummaryCards />
      <DispatchBoard />
      <ShipmentTable />
    </Stack>
  );
}
