import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

interface StatCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  color: 'info.main' | 'success.main' | 'warning.main';
  children?: ReactNode;
}

export const StatCard = ({ label, value, icon, color, children }: StatCardProps) => {
  return (
    <Paper sx={{ p: 2.25, display: 'flex', alignItems: 'center', gap: 1.75 }}>
      <Box
        sx={{
          display: 'grid',
          placeItems: 'center',
          width: 52,
          height: 52,
          flexShrink: 0,
          borderRadius: 1,
          color,
          bgcolor: 'color-mix(in srgb, currentColor 13%, transparent)',
        }}
      >
        {icon}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="body2" color="textSecondary" noWrap>
          {label}
        </Typography>
        <Typography
          noWrap
          sx={{
            fontSize: '1.625rem',
            fontWeight: 600,
            lineHeight: 1.3,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {value}
        </Typography>
        {children}
      </Box>
    </Paper>
  );
};
