import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export const CellSkeleton = ({ label }: { label: string }) => {
  if (label === 'Recipient') {
    return (
      <Stack direction="row" sx={{ alignItems: 'center', gap: 1.25 }}>
        <Skeleton variant="circular" width={34} height={34} sx={{ flexShrink: 0 }} />
        <Box sx={{ flex: 1 }}>
          <Skeleton width="70%" />
          <Skeleton width="90%" height={14} />
        </Box>
      </Stack>
    );
  }
  if (label === 'Priority' || label === 'Status') {
    return <Skeleton variant="rounded" height={32} />;
  }
  if (label === 'Actions') return <Skeleton variant="rounded" width={64} height={31} />;
  return <Skeleton width="80%" sx={{ ml: label === 'COD total' ? 'auto' : 0 }} />;
};
