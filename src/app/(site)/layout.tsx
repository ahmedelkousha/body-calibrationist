import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { isFirebaseConfigured } from "@/lib/firebase/client";
import ScrollToTop from "@/components/site/ScrollToTop";

function FirebaseSetupNotice() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-5 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-sand/70 bg-white/70 p-8 text-center shadow-sm sm:p-10">
        <span className="relative mx-auto block h-16 w-16 overflow-hidden rounded-full ring-1 ring-sand">
          <Image src="/logo.jpg" alt="Shelley's" fill sizes="64px" className="object-cover" />
        </span>
        <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-gold">Shelley&apos;s · Skin &amp; Body Studio</p>
        <h1 className="mt-2 font-display text-3xl text-ink">Connecting the studio</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          The site is ready, but its content lives in Cloud Firestore. Add your Firebase credentials to{" "}
          <code className="rounded bg-cream-deep px-1.5 py-0.5 text-[12px]">.env.local</code> and restart the server:
        </p>

        <div className="mt-5 rounded-2xl bg-cream-deep/60 p-4 text-left font-mono text-[11px] leading-relaxed text-ink">
          <p className="text-ink-soft"># .env.local</p>
          <p className="mt-1 text-teal">NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key</p>
          <p className="text-teal">NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id</p>
          <p className="text-ink-soft/70">NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com</p>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-ink-soft">
          Once connected, you can sign in to the studio dashboard to manage treatments, store products, journal posts, and workshops.
        </p>

        <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/login"
            className="w-full rounded-full bg-teal px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-cream transition hover:bg-ink sm:w-auto"
          >
            Dashboard sign-in
          </Link>
          <Link
            href="/"
            className="w-full rounded-full border border-sand px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-ink-soft transition hover:border-teal hover:text-teal sm:w-auto"
          >
            Try again
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  if (!isFirebaseConfigured) {
    return <FirebaseSetupNotice />;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <ScrollToTop/>
      <Footer />
    </div>
  );
}
