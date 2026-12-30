import type { ReactNode } from 'react';
import { useDroppable } from '@dnd-kit/core';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

interface BoardColumnProps {
  id: string;
  title: string;
  subtitle: string;
  count: number;
  emptyText: string;
  isDropTarget: boolean;
  children: ReactNode;
}

export function BoardColumn(props: BoardColumnProps) {
  const { id, title, subtitle, count, emptyText, isDropTarget, children } = props;
  const { setNodeRef } = useDroppable({ id });

  return (
    <Paper component="section" aria-label={title} sx={{ p: 2, minWidth: 0 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography variant="h2">{title}</Typography>
        <Chip label={count} size="small" />
      </Stack>
      <Typography variant="body2" color="textSecondary" noWrap>
        {subtitle}
      </Typography>
      <Box
        ref={setNodeRef}
        sx={{
          mt: 1.5,
          p: 1,
          height: { xs: 300, md: 380 },
          overflowY: 'auto',
          borderRadius: 1,
          border: '1px dashed',
          borderColor: isDropTarget ? 'secondary.main' : 'divider',
          bgcolor: isDropTarget ? 'rgba(15, 118, 110, 0.07)' : 'background.default',
          transition: 'background-color 150ms, border-color 150ms',
        }}
      >
        {count === 0 ? (
          <Typography
            variant="body2"
            color="textSecondary"
            sx={{ height: '100%', display: 'grid', placeItems: 'center', textAlign: 'center' }}
          >
            {emptyText}
          </Typography>
        ) : (
          <Stack spacing={1}>{children}</Stack>
        )}
      </Box>
    </Paper>
  );
}
