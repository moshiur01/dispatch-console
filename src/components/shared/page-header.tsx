import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export const PageHeader = ({ title, subtitle }: { title: string; subtitle: string }) => {
  return (
    <Box>
      <Typography variant="h1">{title}</Typography>
      <Typography color="textSecondary">{subtitle}</Typography>
    </Box>
  );
};
