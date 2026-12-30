/** On phones the first card takes the full row, so the other four make two even rows. */
export const SUMMARY_GRID = {
  display: 'grid',
  gap: { xs: 1.5, sm: 2 },
  gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(5, minmax(0, 1fr))' },
  '& > :first-of-type': { gridColumn: { xs: 'span 2', md: 'auto' } },
} as const;
