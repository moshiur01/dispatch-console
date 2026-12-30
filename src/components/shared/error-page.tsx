import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

/** Shown when a page crashes or its code cannot be downloaded. */
export const ErrorPage = () => {
  return (
    <Container component="main" maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
      <Typography variant="h1">This page could not be shown</Typography>
      <Typography color="textSecondary" sx={{ mt: 1, mb: 3 }}>
        Your shipment changes are saved. Reload the page to continue.
      </Typography>
      <Button variant="contained" onClick={() => window.location.reload()}>
        Reload page
      </Button>
    </Container>
  );
};
