import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { CARD_GAP } from '@/lib/board-drag';
import { TINT } from '@/lib/theme';
import { CardSkeleton } from './card-skeleton';

export const ColumnSkeleton = ({ title, cards }: { title: string; cards: number }) => {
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
};
