import { createTheme } from '@mui/material/styles';

export const SIDEBAR_WIDTH = 232;
export const TOP_BAR_HEIGHT = 64;

/** Light shades of the brand green, plus the cool grey of the table header. */
export const TINT = {
  hover: '#f1f9f5',
  selected: '#d9f0e4',
  column: '#edf3f0',
  tableHeader: '#eef2fb',
};

export const theme = createTheme({
  palette: {
    primary: { main: '#137a4f' },
    warning: { main: '#a16207' },
    success: { main: '#15803d' },
    error: { main: '#be123c' },
    info: { main: '#1d4ed8' },
    background: { default: '#f5f8f7', paper: '#ffffff' },
    text: { primary: '#14231c', secondary: '#54645c' },
    divider: '#dde6e1',
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Outfit Variable", system-ui, sans-serif',
    h1: { fontSize: '1.75rem', fontWeight: 600, letterSpacing: '-0.01em' },
    h2: { fontSize: '1.125rem', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 500 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiPaper: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: { outlined: { boxShadow: '0 1px 3px rgba(16, 60, 40, 0.07)' } },
    },
    MuiMenu: {
      styleOverrides: {
        paper: { marginTop: 4, boxShadow: '0 8px 24px rgba(16, 60, 40, 0.14)' },
        list: { padding: 6 },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          minHeight: 36,
          borderRadius: 6,
          '& + &': { marginTop: 2 },
          '&:hover': { backgroundColor: TINT.hover },
          '&.Mui-selected, &.Mui-selected:hover': { backgroundColor: TINT.selected },
        },
      },
    },
    // The same corners as the inputs and buttons, not the fully round MUI chips.
    MuiChip: { styleOverrides: { root: { borderRadius: 10 }, sizeSmall: { borderRadius: 7 } } },
    MuiSkeleton: {
      defaultProps: { animation: 'wave' },
      styleOverrides: {
        root: { '@media (prefers-reduced-motion: reduce)': { '&::after': { animation: 'none' } } },
      },
    },
    MuiAppBar: { defaultProps: { variant: 'elevation', elevation: 0, color: 'inherit' } },
    MuiTableCell: {
      styleOverrides: {
        root: ({ theme }) => ({ borderBottomColor: theme.palette.divider, paddingInline: 14 }),
        head: { fontWeight: 600 },
      },
    },
  },
});
