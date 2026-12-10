'use client';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import Sidebar from './Sidebar';
import { AuthProvider, useAuth } from './AuthProvider';
import { getClientDb } from '@/lib/firebase/client';

function HoldingScreen({ label }: { label: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f3ea] px-5">
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-sand">
          <Image
            src="/logo.jpg"
            alt="The body calibrationist logo"
            fill
            sizes="48px"
            className="object-cover"
          />
        </span>
        <span className="h-1 w-32 overflow-hidden rounded-full bg-sand/70">
          <span className="block h-full w-1/2 animate-pulse rounded-full bg-teal/60" />
        </span>
        <p className="text-[10px] uppercase tracking-[0.24em] text-ink-soft">
          {label}
        </p>
      </div>
    </div>
  );
}

function DashboardFrame({ children }: { children: React.ReactNode }) {
  const { user, loading, error } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [newInquiries, setNewInquiries] = useState(0);

  useEffect(() => {
    if (!loading && !error && !user) {
      const next = encodeURIComponent(pathname || '/dashboard');
      router.replace(`/login?next=${next}`);
    }
  }, [loading, error, user, router, pathname]);

  useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(
      query(
        collection(getClientDb(), 'inquiries'),
        where('status', '==', 'new')
      ),
      (snapshot) => setNewInquiries(snapshot.size),
      () => setNewInquiries(0)
    );

    return unsubscribe;
  }, [user]);

  if (loading) return <HoldingScreen label="Checking your studio session…" />;
  if (error)
    return <HoldingScreen label="Something went wrong. Please refresh." />;
  if (!user) return <HoldingScreen label="Taking you to sign in…" />;

  return (
    <div className="min-h-screen bg-[#f7f3ea]">
      <Sidebar newInquiries={newInquiries} />
      <div className="lg:pl-72">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 sm:px-8 lg:pt-10">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <DashboardFrame>{children}</DashboardFrame>
    </AuthProvider>
  );
}
