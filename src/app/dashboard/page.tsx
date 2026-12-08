import DashboardOverview from '@/components/dashboard/DashboardOverview';

export const revalidate = 86400;
export const metadata = { title: 'Overview | Dashboard' };

export default function DashboardPage() {
  return <DashboardOverview />;
}
