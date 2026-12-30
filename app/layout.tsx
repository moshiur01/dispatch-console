import { Suspense } from 'react';
import Container from '@mui/material/Container';
import { Outlet } from 'react-router';
import { Navbar } from '@/components/shared/layout/navbar';
import { ShipmentsGate } from '@/components/shared/shipments-gate';

export default function Layout() {
  return (
    <>
      <Navbar />
      <Container component="main" maxWidth="xl" sx={{ py: 3 }}>
        <ShipmentsGate>
          <Suspense>
            <Outlet />
          </Suspense>
        </ShipmentsGate>
      </Container>
    </>
  );
}
