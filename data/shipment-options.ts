import type { ShipmentPriority, ShipmentStatus } from '@/interface';

export const SHIPMENT_STATUSES: ShipmentStatus[] = [
  'Unassigned',
  'Out for Delivery',
  'Delivered',
  'Failed',
];

export const SHIPMENT_PRIORITIES: ShipmentPriority[] = ['Standard', 'Express', 'Fragile'];

export const FAILURE_REASONS = ['Customer unavailable', 'Gate locked', 'Wrong address'];
