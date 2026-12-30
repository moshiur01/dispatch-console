import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

/** The driver page in the same sizes, so nothing moves when the shipments arrive. */
export const WorkspaceSkeleton = () => {
  return (
    <Stack spacing={2.5}>
      <Stack spacing={2}>
        <Skeleton variant="rounded" height={218} />
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(3, minmax(0, 1fr))' },
          }}
        >
          {[0, 1, 2].map((card) => (
            <Paper key={card} sx={{ p: 2.25, display: 'flex', alignItems: 'center', gap: 1.75 }}>
              <Skeleton variant="rounded" width={52} height={52} />
              <Box sx={{ flex: 1 }}>
                <Skeleton width="50%" />
                <Skeleton width="35%" height={34} />
              </Box>
            </Paper>
          ))}
        </Box>
      </Stack>
      <Box>
        <Typography variant="h2">Stops</Typography>
        <Typography variant="body2" sx={{ mb: 1.5 }}>
          <Skeleton width={260} />
        </Typography>
        <Stack spacing={1.5}>
          {[0, 1, 2].map((stop) => (
            <Paper key={stop} sx={{ p: 1.5, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Skeleton variant="circular" width={28} height={28} sx={{ ml: 3 }} />
              <Box sx={{ flex: 1 }}>
                <Skeleton width="30%" height={24} />
                <Skeleton width="45%" />
                <Skeleton width="35%" />
              </Box>
              <Skeleton
                variant="rounded"
                width={210}
                height={37}
                sx={{ display: { xs: 'none', md: 'block' } }}
              />
            </Paper>
          ))}
        </Stack>
      </Box>
    </Stack>
  );
};
