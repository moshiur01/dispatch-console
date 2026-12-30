export const COLUMNS = [
  { label: 'Tracking ID', width: 150 },
  { label: 'Recipient', width: 190 },
  { label: 'Phone', width: 160 },
  { label: 'Street address', width: 190 },
  { label: 'City / postal code', width: 180 },
  { label: 'Manifest items', width: 260 },
  { label: 'COD total', width: 120, align: 'right' },
  { label: 'Priority', width: 140 },
  { label: 'Status', width: 180 },
  { label: 'Actions', width: 120 },
] as const;

export const TABLE_WIDTH = COLUMNS.reduce((total, { width }) => total + width, 0);

/** Fixed columns need a solid background, or the scrolling cells show through. */
export const PINNED_LEFT = {
  position: 'sticky',
  left: 0,
  zIndex: 1,
  bgcolor: 'background.paper',
  borderRight: '1px solid',
  borderRightColor: 'divider',
} as const;

/** On phones two fixed columns would cover the table, so only the left one stays. */
export const PINNED_RIGHT = {
  position: { xs: 'static', sm: 'sticky' },
  right: 0,
  zIndex: 1,
  bgcolor: 'background.paper',
  borderLeft: '1px solid',
  borderLeftColor: 'divider',
} as const;
