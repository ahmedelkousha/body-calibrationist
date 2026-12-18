import { AuthProvider } from '@/components/dashboard/AuthProvider';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { StudioDataProvider } from '@/components/dashboard/StudioDataProvider';

export const metadata = {
  title: 'Body Calibrationist studio dashboard',
  description: 'Manage blogs, products and client inquiries.',
  robots: { index: false, follow: false },
};

/**
 * The layout itself stays a server component so `metadata` and the `robots`
 * directive survive. Everything below it is gated in the browser by the
 * AuthProvider inside DashboardShell.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <StudioDataProvider>
        <DashboardShell>{children}</DashboardShell>
      </StudioDataProvider>
    </AuthProvider>
  );
}
