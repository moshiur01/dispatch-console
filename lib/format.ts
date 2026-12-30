import type { Address, Recipient } from '@/interface';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const formatCurrency = (amount: number) => currency.format(amount);

export const formatName = ({ firstName, lastName }: Recipient) => `${firstName} ${lastName}`;

export const formatAddress = ({ street, city, state, postalCode }: Address) =>
  `${street}, ${city}, ${state} ${postalCode}`;

export const formatItemCount = (count: number) => `${count} ${count === 1 ? 'item' : 'items'}`;
