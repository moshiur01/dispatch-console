import type { DemoAccount } from '@/interface';
import { DEMO_DRIVER } from './drivers';

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    label: 'Admin',
    email: 'admin@dispatch.demo',
    password: import.meta.env.VITE_DEMO_ADMIN_PASSWORD ?? '',
    role: 'admin',
  },
  {
    label: 'Driver',
    email: DEMO_DRIVER.email,
    password: import.meta.env.VITE_DEMO_DRIVER_PASSWORD ?? '',
    role: 'user',
  },
];
