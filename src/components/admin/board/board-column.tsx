import { useEffect, type ReactNode } from 'react';
import { useDroppable } from '@dnd-kit/core';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { TINT } from '@/lib/theme';
import { useDragMotion } from '@/hooks/use-drag-motion';
import { CARD_GAP } from '@/lib/board-drag';

interface BoardColumnProps {
  id: string;
  title: string;
  subtitle: string;
  count: number;
  emptyText: string;
  /** The free space that shows where the dragged card will land. */
  slot: { top: number; height: number } | null;
  children: ReactNode;
}

export const BoardColumn = (props: BoardColumnProps) => {
  const { id, title, subtitle, count, emptyText, slot, children } = props;
  const isDropTarget = slot !== null;
  const { shiftTransition } = useDragMotion();
  const { setNodeRef, node } = useDroppable({ id });

  // The pool keeps its own order, so the free space can be far down the list. Scroll to it.
  useEffect(() => {
    const list = node.current;
    if (!list || !slot) return;
    const bottom = slot.top + slot.height + 2 * CARD_GAP;
    if (slot.top < list.scrollTop) list.scrollTop = slot.top;
    else if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight;
    // Only when the card enters the column. After that, the person controls the scroll.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDropTarget]);

  return (
    <Paper component="section" aria-label={title} sx={{ p: 2, minWidth: 0 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography variant="h2">{title}</Typography>
        <Chip
          label={count}
          size="small"
          sx={{ fontWeight: 600, color: 'primary.dark', bgcolor: TINT.selected }}
        />
      </Stack>
      <Typography variant="body2" color="textSecondary" noWrap>
        {subtitle}
      </Typography>
      <Box
        ref={setNodeRef}
        sx={{
          mt: 1.5,
          p: 1,
          height: { xs: 300, md: 400 },
          overflowY: 'auto',
          scrollbarWidth: 'thin',
          borderRadius: 1,
          border: '1px dashed',
          borderColor: isDropTarget ? 'primary.main' : 'transparent',
          bgcolor: isDropTarget ? TINT.hover : TINT.column,
          transition: 'background-color 150ms, border-color 150ms',
        }}
      >
        {count === 0 && !slot && (
          <Typography
            variant="body2"
            color="textSecondary"
            sx={{ height: '100%', display: 'grid', placeItems: 'center', textAlign: 'center' }}
          >
            {emptyText}
          </Typography>
        )}
        <Box sx={{ position: 'relative' }}>
          {slot && (
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                insetInline: 0,
                top: 0,
                height: slot.height,
                transform: `translateY(${slot.top}px)`,
                transition: shiftTransition,
                borderRadius: 1,
                border: '1px dashed',
                borderColor: 'primary.main',
                bgcolor: TINT.selected,
              }}
            />
          )}
          <Stack sx={{ gap: `${CARD_GAP}px` }}>{children}</Stack>
        </Box>
      </Box>
    </Paper>
  );
};
