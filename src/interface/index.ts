export type ShipmentStatus = 'Unassigned' | 'Out for Delivery' | 'Delivered' | 'Failed';
export type ShipmentPriority = 'Standard' | 'Express' | 'Fragile';

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface Recipient {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  company: string;
  address: Address;
}

export interface ManifestItem {
  id: number;
  title: string;
  quantity: number;
  unitPrice: number;
  /** Line total after discount, so the lines add up to the COD amount. */
  subtotal: number;
}

export interface Shipment {
  trackingId: string;
  recipient: Recipient;
  items: ManifestItem[];
  codAmount: number;
  assignedDriverId: string | null;
  /** 1-based position in the driver's route. 0 while unassigned. */
  routeOrder: number;
  status: ShipmentStatus;
  priority: ShipmentPriority;
  driverNote: string;
}

export interface Driver {
  id: string;
  name: string;
  email: string;
}

/** The parts of the DummyJSON responses that this app reads. */
export interface DummyUser {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  company: { name: string };
  address: { address: string; city: string; state: string; postalCode: string };
}

export interface DummyCart {
  id: number;
  discountedTotal: number;
  products: {
    id: number;
    title: string;
    price: number;
    quantity: number;
    discountedTotal: number;
  }[];
}

export type UserRole = 'admin' | 'user';

export interface AuthUser {
  uid: string;
  email: string;
  role: UserRole;
}

export interface DemoAccount {
  label: string;
  email: string;
  password: string;
  role: UserRole;
}
