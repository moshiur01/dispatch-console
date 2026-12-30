import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import { useTheme } from '@mui/material/styles';
import { Toaster as SonnerToaster } from 'sonner';
import { TOP_BAR_HEIGHT } from '@/lib/theme';

export const Toaster = () => {
  const { palette, typography, shape, zIndex } = useTheme();

  return (
    <SonnerToaster
      position="top-right"
      offset={{ top: TOP_BAR_HEIGHT + 12, right: 24 }}
      mobileOffset={{ top: 68 }}
      icons={{
        success: <CheckCircleIcon color="success" fontSize="small" />,
        error: <ErrorIcon color="error" fontSize="small" />,
      }}
      style={{ zIndex: zIndex.snackbar }}
      toastOptions={{
        style: {
          fontFamily: typography.fontFamily,
          fontSize: typography.body2.fontSize,
          color: palette.text.primary,
          background: palette.background.paper,
          borderColor: palette.divider,
          borderRadius: shape.borderRadius,
        },
        actionButtonStyle: {
          background: palette.primary.main,
          color: palette.primary.contrastText,
          fontWeight: 600,
          height: 28,
          paddingInline: 12,
        },
      }}
    />
  );
};
