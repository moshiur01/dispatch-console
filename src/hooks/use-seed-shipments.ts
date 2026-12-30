import { useEffect } from 'react';
import { seedShipments } from '@/store/shipments/seed-shipments';
import { selectSeedError, selectSeedStatus } from '@/store/shipments/shipments-selectors';
import { useAppDispatch, useAppSelector } from './use-store';

export const useSeedShipments = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectSeedStatus);
  const error = useAppSelector(selectSeedError);

  useEffect(() => {
    dispatch(seedShipments());
  }, [dispatch]);

  return { status, error, retry: () => dispatch(seedShipments()) };
};
