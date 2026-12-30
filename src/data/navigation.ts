import DashboardIcon from '@mui/icons-material/SpaceDashboardOutlined';
import BoardIcon from '@mui/icons-material/SwapHorizOutlined';
import TableIcon from '@mui/icons-material/TableRowsOutlined';
import RouteIcon from '@mui/icons-material/RouteOutlined';
import type { UserRole } from '@/interface';

/** Each role has one page, so the links jump to the sections of that page. */
export const NAVIGATION: Record<
  UserRole,
  { label: string; sectionId: string; icon: typeof DashboardIcon }[]
> = {
  admin: [
    { label: 'Overview', sectionId: 'overview', icon: DashboardIcon },
    { label: 'Dispatch board', sectionId: 'board', icon: BoardIcon },
    { label: 'All shipments', sectionId: 'shipments', icon: TableIcon },
  ],
  user: [
    { label: 'Overview', sectionId: 'overview', icon: DashboardIcon },
    { label: 'My stops', sectionId: 'stops', icon: RouteIcon },
  ],
};

export const PAGE_HEADERS: Record<UserRole, { title: string; subtitle: string }> = {
  admin: {
    title: 'Dispatch',
    subtitle: 'Assign parcels, set priorities and follow every delivery.',
  },
  user: { title: 'My route', subtitle: 'Plan your stops and record each delivery.' },
};
