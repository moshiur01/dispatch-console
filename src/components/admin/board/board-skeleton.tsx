import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CARD_GAP } from '@/lib/board-drag';
import { TINT } from '@/lib/theme';

function CardSkeleton() {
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
}

function ColumnSkeleton({ title, cards }: { title: string; cards: number }) {
  return (
    <Paper sx={{ p: 2, minWidth: 0 }}>
      <Typography variant="h2" sx={{ lineHeight: '24px' }}>
        {title}
      </Typography>
      <Typography variant="body2">
        <Skeleton width={180} />
      </Typography>
      <Stack
        sx={{
          mt: 1.5,
          p: 1,
          gap: `${CARD_GAP}px`,
          height: { xs: 300, md: 400 },
          overflow: 'hidden',
          borderRadius: 1,
          border: '1px solid transparent',
          bgcolor: TINT.column,
        }}
      >
        {Array.from({ length: cards }, (_, index) => (
          <CardSkeleton key={index} />
        ))}
      </Stack>
    </Paper>
  );
}

export function BoardSkeleton() {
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
}
