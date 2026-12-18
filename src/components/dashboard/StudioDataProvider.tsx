'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { Database } from '@/lib/types';
import type { StudioOrder } from '@/lib/stripe/types';
import { readCollection } from '@/lib/firebase/data';
import { useAuth } from '@/components/dashboard/AuthProvider';

async function fetchAll(): Promise<Database> {
  const [services, products, blogs, events, stories, inquiries] =
    await Promise.all([
      readCollection('services'),
      readCollection('products'),
      readCollection('blogs'),
      readCollection('events'),
      readCollection('stories'),
      readCollection('inquiries'),
    ]);
  return { services, products, blogs, events, stories, inquiries };
}

function useStudioDataValue() {
  const { user } = useAuth();
  const [data, setData] = useState<Database | null>(null);
  const [error, setError] = useState('');
  const [orders, setOrders] = useState<StudioOrder[] | null>(null);
  const [ordersError, setOrdersError] = useState('');
  const [ordersLoading, setOrdersLoading] = useState(false);
  const latestOrdersRequest = useRef(0);

  const refresh = useCallback(
    () =>
      fetchAll()
        .then((fresh) => {
          setData(fresh);
          setError('');
        })
        .catch(() => setError('Could not load the studio data.')),
    []
  );

  // Not called on mount: the Orders page asks for it
  const refreshOrders = useCallback(async () => {
    if (!user) return;
    const requestId = ++latestOrdersRequest.current;
    setOrdersLoading(true);
    setOrdersError('');

    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/stripe/orders?kind=all', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const body = (await response.json().catch(() => ({}))) as {
        orders?: StudioOrder[];
        error?: string;
      };
      if (!response.ok) {
        throw new Error(body.error || 'Could not load orders.');
      }
      // Ignore an older request that finishes after a newer one
      if (requestId === latestOrdersRequest.current) {
        setOrders(body.orders ?? []);
      }
    } catch (caught) {
      if (requestId === latestOrdersRequest.current) {
        setOrdersError(
          caught instanceof Error ? caught.message : 'Could not load orders.'
        );
      }
    } finally {
      if (requestId === latestOrdersRequest.current) {
        setOrdersLoading(false);
      }
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return useMemo(
    () => ({
      data,
      setData,
      error,
      refresh,
      orders,
      ordersError,
      ordersLoading,
      refreshOrders,
    }),
    [data, error, refresh, orders, ordersError, ordersLoading, refreshOrders]
  );
}

const StudioDataContext = createContext<ReturnType<
  typeof useStudioDataValue
> | null>(null);

export function StudioDataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const value = useStudioDataValue();
  return (
    <StudioDataContext.Provider value={value}>
      {children}
    </StudioDataContext.Provider>
  );
}

export function useStudioData() {
  const context = useContext(StudioDataContext);
  if (!context) {
    throw new Error('useStudioData must be used inside StudioDataProvider');
  }
  return context;
}
