import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { COLUMNS, PINNED_LEFT, PINNED_RIGHT } from './columns';
import { TableFrame } from './table-frame';

function CellSkeleton({ label }: { label: string }) {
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
}

export function TableSkeleton() {
  return (
    <Paper sx={{ minHeight: 640 }}>
      <Box sx={{ p: 2 }}>
        <Typography variant="h2">All shipments</Typography>
        <Typography variant="body2" sx={{ mb: 2 }}>
          <Skeleton width={120} />
        </Typography>
        <Stack
          direction={{ xs: 'column', xl: 'row' }}
          sx={{ gap: 1.5, justifyContent: 'space-between' }}
        >
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
            {[64, 114, 136, 102, 78].map((width) => (
              <Skeleton key={width} variant="rounded" width={width} height={40} />
            ))}
          </Stack>
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1.5 }}>
            <Skeleton
              variant="rounded"
              height={40}
              sx={{ width: { xs: '100%', md: 400, xl: 380 } }}
            />
            <Skeleton variant="rounded" height={40} sx={{ width: { xs: '100%', sm: 160 } }} />
            <Skeleton variant="rounded" height={40} sx={{ width: { xs: '100%', sm: 160 } }} />
          </Stack>
        </Stack>
      </Box>
      <TableFrame>
        {Array.from({ length: 10 }, (_, row) => (
          <TableRow key={row} sx={{ '& > td': { height: 61 } }}>
            {COLUMNS.map(({ label }, index) => (
              <TableCell
                key={label}
                sx={
                  index === 0
                    ? PINNED_LEFT
                    : index === COLUMNS.length - 1
                      ? PINNED_RIGHT
                      : undefined
                }
              >
                <CellSkeleton label={label} />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableFrame>
    </Paper>
  );
}
