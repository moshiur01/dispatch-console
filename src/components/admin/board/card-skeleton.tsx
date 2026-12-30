import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';

export const CardSkeleton = () => {
  return (
    <Paper sx={{ p: 1, display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Skeleton variant="rounded" width={16} height={24} sx={{ ml: 1 }} />
      <Skeleton
        variant="circular"
        width={34}
        height={34}
        sx={{ flexShrink: 0, display: { xs: 'none', sm: 'block' } }}
      />
      <Box sx={{ flex: 1 }}>
        <Typography variant="body2">
          <Skeleton width="45%" />
        </Typography>
        <Typography variant="caption" component="p">
          <Skeleton width="70%" />
        </Typography>
      </Box>
      <Skeleton variant="rounded" width={92} height={24} />
      <Skeleton variant="circular" width={20} height={20} sx={{ mr: 0.5 }} />
    </Paper>
  );
};
