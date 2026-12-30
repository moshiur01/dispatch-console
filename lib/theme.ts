import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#17324d' },
    secondary: { main: '#0f766e' },
    warning: { main: '#b45309' },
    success: { main: '#15803d' },
    error: { main: '#b91c1c' },
    info: { main: '#1d5fa8' },
    background: { default: '#f3f5f7', paper: '#ffffff' },
    text: { primary: '#14212e', secondary: '#52616f' },
    divider: '#dbe1e7',
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: '"Inter Variable", system-ui, sans-serif',
    h1: { fontSize: '1.5rem', fontWeight: 650, letterSpacing: '-0.015em' },
    h2: { fontSize: '1.125rem', fontWeight: 650 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiPaper: { defaultProps: { variant: 'outlined' } },
    MuiAppBar: { defaultProps: { variant: 'elevation', elevation: 0 } },
  },
});
