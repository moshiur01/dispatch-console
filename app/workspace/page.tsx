import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { KpiCards } from '@/components/workspace/kpi-cards';
import { RouteMap } from '@/components/workspace/route-map';
import { RouteList } from '@/components/workspace/route-list';
import { useAppSelector } from '@/hooks/use-store';
import { selectCurrentUser } from '@/store/auth/auth-selectors';

const WorkspacePage = () => {
  const user = useAppSelector(selectCurrentUser);
  if (!user) return null;

  return (
    <Stack spacing={2.5}>
      <Stack spacing={2}>
        <RouteMap driverId={user.uid} />
        <KpiCards driverId={user.uid} />
      </Stack>
      <Box id="stops">
        <Typography variant="h2">Stops</Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mb: 1.5 }}>
          Drag a stop to change the order of your route.
        </Typography>
        <RouteList driverId={user.uid} />
      </Box>
    </Stack>
  );
};

export default WorkspacePage;
