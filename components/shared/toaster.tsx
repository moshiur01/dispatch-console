import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import { useTheme } from '@mui/material/styles';
import { Toaster as SonnerToaster } from 'sonner';

/** Sonner with the fonts and colours of the MUI theme. */
export function Toaster() {
  const { palette, typography, shape, zIndex } = useTheme();

  return (
    <SonnerToaster
      position="bottom-center"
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
}
