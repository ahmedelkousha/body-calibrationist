import type { Metadata } from 'next';
import { Geist, Geist_Mono, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/components/cart/CartProvider';
import CartDrawer from '@/components/cart/CartDrawer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const display = Cormorant_Garamond({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.bodycalibrationist.com'),
  title: {
    default:
      'The Body Calibrationist | Transforming Tension Into Liberated Movement',
    template: '%s | The Body Calibrationist',
  },
  description:
    'Reconnect with your body and rediscover freedom of movement. Experience personalised fascia release, bodywork, facial fascia treatments and transformational breathwork with Shelley on the Gold Coast and in Ipswich, Queensland.',
  keywords: [
    'The Body Calibrationist',
    'Shelley Studio',
    'fascia release',
    'fascia bodywork',
    'remedial massage',
    'bodywork Gold Coast',
    'fascia release Gold Coast',
    'massage Nerang',
    'massage Ipswich',
    'face fascia release',
    'transformational breathwork',
    '1:1 breathwork',
    'holistic wellness',
    'nervous system regulation',
    'body awareness',
    'wellness Gold Coast',
    'wellness Ipswich',
    'Nerang QLD',
    'Raceview QLD',
  ],
  openGraph: {
    title:
      'The Body Calibrationist | Transforming Tension Into Liberated Movement',

    description:
      "Personalised fascia-focused bodywork, transformational breathwork and integrated wellness experiences. Reconnect with your body, release restrictions and rediscover ease in movement with Shelley.",
    type: 'website',
    siteName: "The Body Calibrationist",
    images: [
      {
        url: "/images/heroImg.webp",
        width: 1024,
        height: 768,
        alt: "The Body Calibrationist – Personalised bodywork and holistic wellness",
      },
    ],
  },
  icons: { icon: '/logo.jpg' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink">
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
