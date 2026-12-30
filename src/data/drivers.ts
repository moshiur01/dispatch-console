import type { Driver } from '@/interface';

/** The id must equal the driver's Firebase UID, so /workspace can find their shipments. */
export const DEMO_DRIVER: Driver = {
  id: import.meta.env.VITE_DRIVER_UID || 'demo-driver',
  name: 'Demo Driver',
  email: 'driver@dispatch.demo',
};
