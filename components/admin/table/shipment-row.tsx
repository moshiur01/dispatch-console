import { memo, useState } from 'react';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { TINT } from '@/lib/theme';
import { FailureDialog } from '@/components/shared/shipment/failure-dialog';
import { ManifestTable } from '@/components/shared/shipment/manifest-table';
import { PriorityChip } from '@/components/shared/shipment/priority-chip';
import { RecipientAvatar } from '@/components/shared/shipment/recipient-avatar';
import { StatusChip } from '@/components/shared/shipment/status-chip';
import { TruncatedText } from '@/components/shared/truncated-text';
import { DEMO_DRIVER } from '@/data/drivers';
import { SHIPMENT_PRIORITIES, SHIPMENT_STATUSES } from '@/data/shipment-options';
import { STATUS_COLORS } from '@/data/shipment-styles';
import { useShipmentActions } from '@/hooks/use-shipment-actions';
import type { Shipment, ShipmentStatus } from '@/interface';
import { formatAddress, formatCurrency, formatItemCount, formatName } from '@/lib/format';
import { COLUMNS, PINNED_LEFT, PINNED_RIGHT } from './columns';
import { InlineSelect } from './inline-select';

export const ShipmentRow = memo(function ShipmentRow({ shipment }: { shipment: Shipment }) {
  const { assign, unassign, changePriority, changeStatus } = useShipmentActions();
  const [isOpen, setIsOpen] = useState(false);
  const [isReporting, setIsReporting] = useState(false);
  const { trackingId, recipient, items, status, priority, driverNote } = shipment;
  const { address } = recipient;

  function saveStatus(next: ShipmentStatus, note?: string) {
    changeStatus(trackingId, next, DEMO_DRIVER.id, note);
  }

  return (
    <>
      <TableRow
        sx={{ '& > td': { borderBottom: 0, height: 60 }, '&:hover > td': { bgcolor: TINT.hover } }}
      >
        <TableCell sx={PINNED_LEFT}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <IconButton
              size="small"
              edge="start"
              aria-expanded={isOpen}
              aria-label={`Details of ${trackingId}`}
              onClick={() => setIsOpen((open) => !open)}
            >
              <KeyboardArrowDownIcon
                fontSize="small"
                sx={{
                  transition: 'transform 150ms',
                  transform: isOpen ? 'none' : 'rotate(-90deg)',
                }}
              />
            </IconButton>
            <Typography variant="body2" noWrap sx={{ fontWeight: 600, color: 'primary.main' }}>
              {trackingId}
            </Typography>
          </Box>
        </TableCell>
        <TableCell>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <RecipientAvatar recipient={recipient} />
            <Box sx={{ minWidth: 0 }}>
              <TruncatedText sx={{ fontWeight: 500 }}>{formatName(recipient)}</TruncatedText>
              <TruncatedText variant="caption" color="textSecondary" component="p">
                {recipient.company}
              </TruncatedText>
            </Box>
          </Box>
        </TableCell>
        <TableCell>
          <TruncatedText>{recipient.phone}</TruncatedText>
        </TableCell>
        <TableCell>
          <TruncatedText>{address.street}</TruncatedText>
        </TableCell>
        <TableCell>
          <TruncatedText>{`${address.city} ${address.postalCode}`}</TruncatedText>
        </TableCell>
        <TableCell>
          <TruncatedText>
            {`${formatItemCount(items.length)}: ${items.map(({ title }) => title).join(', ')}`}
          </TruncatedText>
        </TableCell>
        <TableCell align="right" sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
          {formatCurrency(shipment.codAmount)}
        </TableCell>
        <TableCell>
          <InlineSelect
            label={`Priority of ${trackingId}`}
            value={priority}
            options={SHIPMENT_PRIORITIES}
            onChange={(next) => changePriority(trackingId, next)}
            renderOption={(option) => <PriorityChip priority={option} />}
          />
        </TableCell>
        <TableCell>
          <InlineSelect
            label={`Status of ${trackingId}`}
            value={status}
            options={SHIPMENT_STATUSES}
            onChange={(next) => (next === 'Failed' ? setIsReporting(true) : saveStatus(next))}
            color={STATUS_COLORS[status]}
            renderOption={(option) => <StatusChip status={option} />}
          />
          {isReporting && (
            <FailureDialog
              trackingId={trackingId}
              onClose={() => setIsReporting(false)}
              onSave={(note) => {
                saveStatus('Failed', note);
                setIsReporting(false);
              }}
            />
          )}
        </TableCell>
        <TableCell sx={PINNED_RIGHT}>
          {status === 'Unassigned' ? (
            <Button
              size="small"
              sx={{ bgcolor: TINT.selected, color: 'primary.dark' }}
              onClick={() => assign(trackingId)}
            >
              Assign
            </Button>
          ) : (
            <Button
              size="small"
              color="error"
              disabled={status === 'Delivered'}
              onClick={() => unassign(trackingId)}
            >
              Unassign
            </Button>
          )}
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={COLUMNS.length} sx={{ p: 0 }}>
          <Collapse in={isOpen} unmountOnExit>
            {/* Stays in view while the table scrolls sideways. cqw is the visible table width. */}
            <Box
              sx={{
                position: 'sticky',
                left: 0,
                width: '100cqw',
                maxWidth: 760,
                // Lines up with the tracking ID above.
                pl: 5.5,
                pr: 2,
                py: 2,
              }}
            >
              <Typography variant="body2" color="textSecondary" sx={{ mb: 1.5 }}>
                {formatAddress(address)}
              </Typography>
              {driverNote && (
                <Alert severity="error" sx={{ mb: 1.5 }}>
                  Failed: {driverNote}
                </Alert>
              )}
              <ManifestTable shipment={shipment} />
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
});
