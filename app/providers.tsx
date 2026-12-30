import type { ReactNode } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { Provider } from 'react-redux';
import { Toaster } from '@/components/shared/toaster';
import { theme } from '@/lib/theme';
import { watchAuth } from '@/lib/auth';
import { createPersistedStore } from '@/store';
import { authChanged } from '@/store/auth/auth-slice';

const store = createPersistedStore();
watchAuth((user) => store.dispatch(authChanged(user)));

export const Providers = ({ children }: { children: ReactNode }) => {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
        <Toaster />
      </ThemeProvider>
    </Provider>
  );
};
