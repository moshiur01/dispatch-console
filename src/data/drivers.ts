import type { Driver } from '@/interface';

export const DEMO_DRIVER: Driver = {
  id: import.meta.env.VITE_DRIVER_UID || 'demo-driver',
  name: 'Demo Driver',
  email: 'driver@dispatch.demo',
};
