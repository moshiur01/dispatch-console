import type { HTMLAttributes, ReactNode, Ref } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import type { SxProps } from '@mui/material/styles';
import { DragHandle } from '@/components/shared/drag-handle';
import { RecipientAvatar } from '@/components/shared/shipment/recipient-avatar';
import { TruncatedText } from '@/components/shared/truncated-text';
import type { Shipment } from '@/interface';
import { formatAddress, formatName } from '@/lib/format';

interface BoardCardProps extends HTMLAttributes<HTMLDivElement> {
  shipment: Shipment;
  ref?: Ref<HTMLDivElement>;
  handle?: ReactNode;
  chip?: ReactNode;
  children?: ReactNode;
  sx?: SxProps;
}

export const BoardCard = ({
  shipment,
  ref,
  handle,
  chip,
  children,
  sx,
  ...props
}: BoardCardProps) => {
  const { trackingId, recipient } = shipment;

  return (
    <Paper
      ref={ref}
      {...props}
      sx={{
        px: 1,
        py: 1,
        cursor: 'grab',
        userSelect: 'none',
        '&:hover': { borderColor: 'primary.main' },
        ...(sx as object),
      }}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        {handle ?? <DragHandle label={`Move ${trackingId}`} />}
        <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
          <RecipientAvatar recipient={recipient} />
        </Box>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          sx={{ flex: 1, minWidth: 0, gap: { xs: 0.5, sm: 1 }, alignItems: { sm: 'center' } }}
        >
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <TruncatedText sx={{ fontWeight: 600 }}>
              {`${trackingId} · ${formatName(recipient)}`}
            </TruncatedText>
            <TruncatedText variant="caption" color="textSecondary" component="p">
              {formatAddress(recipient.address)}
            </TruncatedText>
          </Box>
          {chip && <Box>{chip}</Box>}
        </Stack>
        {children}
      </Stack>
    </Paper>
  );
};
