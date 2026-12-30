import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { useAppSelector } from '@/hooks/use-store';
import { formatCurrency } from '@/lib/format';
import { selectDriverKpis } from '@/store/shipments/shipments-selectors';

function KpiCard({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children?: ReactNode;
}) {
  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="body2" color="textSecondary">
        {label}
      </Typography>
      <Typography
        sx={{ fontSize: '1.625rem', fontWeight: 650, fontVariantNumeric: 'tabular-nums' }}
      >
        {value}
      </Typography>
      {children}
    </Paper>
  );
}

export function KpiCards({ driverId }: { driverId: string }) {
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
      <KpiCard label="Assigned stops" value={String(assignedStops)} />
      <KpiCard label="Completed deliveries" value={`${completedDeliveries} of ${assignedStops}`}>
        <LinearProgress
          variant="determinate"
          color="success"
          aria-label="Completed deliveries"
          value={assignedStops ? (completedDeliveries / assignedStops) * 100 : 0}
          sx={{ mt: 1, borderRadius: 1, bgcolor: 'divider' }}
        />
      </KpiCard>
      <KpiCard label="COD cash left to collect" value={formatCurrency(remainingCod)} />
    </Box>
  );
}
