import { SHIPMENT_PRIORITIES } from '@/data/shipment-options';
import type { DummyCart, DummyUser, Shipment } from '@/interface';

const FIRST_TRACKING_NUMBER = 1001;
/** The driver starts with a few stops, so /workspace is not empty on the first visit. */
const INITIAL_ROUTE_LENGTH = 3;

/** Pairs cart N with user N. Extra users (25 users, 20 carts) are left out. */
export const buildShipments = (
  users: DummyUser[],
  carts: DummyCart[],
  driverId: string
): Shipment[] => {
  return carts.slice(0, users.length).map((cart, index) => {
    const user = users[index];
    const isAssigned = index < INITIAL_ROUTE_LENGTH;

    return {
      trackingId: `TRK-${FIRST_TRACKING_NUMBER + index}`,
      recipient: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        company: user.company.name,
        address: {
          street: user.address.address,
          city: user.address.city,
          state: user.address.state,
          postalCode: user.address.postalCode,
        },
      },
      items: cart.products.map((product) => ({
        id: product.id,
        title: product.title,
        quantity: product.quantity,
        unitPrice: product.price,
        subtotal: product.discountedTotal,
      })),
      codAmount: cart.discountedTotal,
      assignedDriverId: isAssigned ? driverId : null,
      routeOrder: isAssigned ? index + 1 : 0,
      status: isAssigned ? 'Out for Delivery' : 'Unassigned',
      priority: SHIPMENT_PRIORITIES[index % SHIPMENT_PRIORITIES.length],
      driverNote: '',
    };
  });
};
