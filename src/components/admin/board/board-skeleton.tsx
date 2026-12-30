import Box from '@mui/material/Box';
import { ColumnSkeleton } from './column-skeleton';

export const BoardSkeleton = () => {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
      }}
    >
      <ColumnSkeleton title="Unassigned shipments" cards={6} />
      <ColumnSkeleton title="Active driver queue" cards={3} />
    </Box>
  );
};
