import { Suspense } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { Outlet } from 'react-router';
import { AdminSkeleton } from '@/components/admin/admin-skeleton';
import { Navbar } from '@/components/shared/layout/navbar';
import { Sidebar } from '@/components/shared/layout/sidebar';
import { PageHeader } from '@/components/shared/page-header';
import { ShipmentsGate } from '@/components/shared/shipments-gate';
import { WorkspaceSkeleton } from '@/components/workspace/workspace-skeleton';
import { PAGE_HEADERS } from '@/data/navigation';
import { useAppSelector } from '@/hooks/use-store';
import { selectCurrentUser } from '@/store/auth/auth-selectors';

const Layout = () => {
  const user = useAppSelector(selectCurrentUser);
  if (!user) return null;

  const skeleton = user.role === 'admin' ? <AdminSkeleton /> : <WorkspaceSkeleton />;

  return (
    <>
      <Navbar user={user} />
      <Box sx={{ display: 'flex' }}>
        <Sidebar user={user} />
        <Container
          component="main"
          maxWidth={false}
          // Keeps a section title visible below the sticky bar after a jump from the sidebar.
          sx={{ flex: 1, minWidth: 0, maxWidth: 1760, py: 3, '& [id]': { scrollMarginTop: 84 } }}
        >
          <Box id="overview" sx={{ mb: 2 }}>
            <PageHeader {...PAGE_HEADERS[user.role]} />
          </Box>
          <ShipmentsGate fallback={skeleton}>
            <Suspense fallback={skeleton}>
              <Outlet />
            </Suspense>
          </ShipmentsGate>
        </Container>
      </Box>
    </>
  );
};

export default Layout;
