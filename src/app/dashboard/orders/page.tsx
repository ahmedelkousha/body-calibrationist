import OrdersManager from '@/components/dashboard/OrdersManager';

export const revalidate = 86400;
export const metadata = { title: 'Orders | Dashboard' };

export default function OrdersPage() {
  return <OrdersManager />;
}
