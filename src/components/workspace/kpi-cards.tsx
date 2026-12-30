import CheckCircleIcon from '@mui/icons-material/CheckCircleOutlined';
import PaymentsIcon from '@mui/icons-material/PaymentsOutlined';
import PlaceIcon from '@mui/icons-material/PlaceOutlined';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import { StatCard } from '@/components/shared/stat-card';
import { useAppSelector } from '@/hooks/use-store';
import { formatCurrency } from '@/lib/format';
import { selectDriverKpis } from '@/store/shipments/shipments-selectors';

export const KpiCards = ({ driverId }: { driverId: string }) => {
  const { assignedStops, completedDeliveries, remainingCod } = useAppSelector((state) =>
    selectDriverKpis(state, driverId)
  );

  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))' },
      }}
    >
      <StatCard
        label="Assigned stops"
        value={String(assignedStops)}
        icon={<PlaceIcon />}
        color="info.main"
      />
      <StatCard
        label="Completed deliveries"
        value={`${completedDeliveries} of ${assignedStops}`}
        icon={<CheckCircleIcon />}
        color="success.main"
      >
        <LinearProgress
          variant="determinate"
          color="success"
          aria-label="Completed deliveries"
          value={assignedStops ? (completedDeliveries / assignedStops) * 100 : 0}
          sx={{ mt: 0.75, borderRadius: 1, bgcolor: 'divider' }}
        />
      </StatCard>
      <StatCard
        label="COD cash left to collect"
        value={formatCurrency(remainingCod)}
        icon={<PaymentsIcon />}
        color="warning.main"
      />
    </Box>
  );
};
