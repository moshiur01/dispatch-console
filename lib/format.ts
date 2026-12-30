import type { Address, Recipient } from '@/interface';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const formatCurrency = (amount: number) => currency.format(amount);

const compactCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
});

/** 345886.58 becomes $345.9K. */
export const formatCompactCurrency = (amount: number) => compactCurrency.format(amount);

export const formatName = ({ firstName, lastName }: Recipient) => `${firstName} ${lastName}`;

export const formatAddress = ({ street, city, state, postalCode }: Address) =>
  `${street}, ${city}, ${state} ${postalCode}`;

export const formatItemCount = (count: number) => `${count} ${count === 1 ? 'item' : 'items'}`;

export const formatToday = () =>
  new Date().toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
