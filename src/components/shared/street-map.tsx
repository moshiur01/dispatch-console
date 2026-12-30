import Box from '@mui/material/Box';

/** Faint city streets, drawn behind the content of a green panel. */
export const StreetMap = () => {
  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 800 400"
      preserveAspectRatio="xMidYMid slice"
      sx={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        fill: 'none',
        stroke: 'currentColor',
        opacity: 0.12,
        pointerEvents: 'none',
      }}
    >
      <path
        strokeWidth="10"
        d="M-10 290 C150 250 220 330 380 280 S640 160 810 200 M180 -10 C200 120 120 220 160 410 M560 -10 C520 130 620 240 580 410"
      />
      <path
        strokeWidth="3"
        d="M-10 90 L810 40 M-10 190 L810 110 M-10 370 L810 300 M60 -10 L30 410 M300 -10 L270 410 M430 -10 L450 410 M690 -10 L720 410"
      />
    </Box>
  );
};
