import type { Metadata } from 'next';
import CheckoutForm from '../../../components/store/CheckoutForm';

export const metadata: Metadata = {
  title: 'Checkout',
  description:
    "Securely complete your order from The Body Calibrationist Studio.",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string }>;
}) {
  const params = await searchParams;

  return (
    <CheckoutForm
      canceled={params.canceled === '1'}
    />
  );
}
