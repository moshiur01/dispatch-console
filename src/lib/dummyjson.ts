import type { DummyCart, DummyUser } from '@/interface';

const BASE_URL = 'https://dummyjson.com';

const getJson = async <T>(path: string, signal?: AbortSignal): Promise<T> => {
  const response = await fetch(`${BASE_URL}${path}`, { signal });
  if (!response.ok) {
    throw new Error(`DummyJSON responded with ${response.status}`);
  }
  return response.json() as Promise<T>;
};

export const fetchUsers = async (signal?: AbortSignal): Promise<DummyUser[]> => {
  const { users } = await getJson<{ users: DummyUser[] }>('/users?limit=25', signal);
  return users;
};

export const fetchCarts = async (signal?: AbortSignal): Promise<DummyCart[]> => {
  const { carts } = await getJson<{ carts: DummyCart[] }>('/carts?limit=20', signal);
  return carts;
};
