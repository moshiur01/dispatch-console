export const COLUMNS = [
  { label: 'Tracking ID', width: 140 },
  { label: 'Recipient', width: 215 },
  { label: 'Phone', width: 155 },
  { label: 'Street address', width: 175 },
  { label: 'City / postal code', width: 165 },
  { label: 'Manifest items', width: 170 },
  { label: 'COD total', width: 115, align: 'right' },
  { label: 'Priority', width: 165 },
  { label: 'Status', width: 185 },
  { label: 'Actions', width: 110 },
] as const;

export const TABLE_WIDTH = COLUMNS.reduce((total, { width }) => total + width, 0);

/** Fixed columns need a solid background, or the scrolling cells show through. */
export const PINNED_LEFT = {
  position: 'sticky',
  left: 0,
  zIndex: 1,
  bgcolor: 'background.paper',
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
