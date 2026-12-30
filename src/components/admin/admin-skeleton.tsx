import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import { BoardSkeleton } from './board/board-skeleton';
import { SUMMARY_GRID } from './summary-grid';
import { TableSkeleton } from './table/table-skeleton';

/** The admin page in the same sizes, so nothing moves when the shipments arrive. */
export const AdminSkeleton = () => {
  return (
    <Stack spacing={2.5}>
      <Box sx={SUMMARY_GRID}>
        {[0, 1, 2, 3, 4].map((card) => (
          <Paper key={card} sx={{ p: 2 }}>
            <Skeleton width="65%" height={20} sx={{ mb: 1.5 }} />
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Skeleton width="50%" height={32} />
              <Skeleton variant="rounded" width={42} height={24} />
            </Box>
          </Paper>
        ))}
      </Box>
      <BoardSkeleton />
      <TableSkeleton />
    </Stack>
  );
};
