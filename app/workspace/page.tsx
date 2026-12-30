import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { KpiCards } from '@/components/workspace/kpi-cards';
import { RouteList } from '@/components/workspace/route-list';
import { useAppSelector } from '@/hooks/use-store';
import { selectCurrentUser } from '@/store/auth/auth-selectors';

export default function WorkspacePage() {
  const user = useAppSelector(selectCurrentUser);
  if (!user) return null;

  return (
    <Stack spacing={2.5}>
      <Typography variant="h1">My route</Typography>
      <KpiCards driverId={user.uid} />
      <Box>
        <Typography variant="h2">Stops</Typography>
        <Typography variant="body2" color="textSecondary">
          Drag a stop to change the order of your route.
        </Typography>
      </Box>
      <RouteList driverId={user.uid} />
    </Stack>
  );
}
