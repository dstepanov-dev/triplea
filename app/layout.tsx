import type { Metadata, Viewport } from 'next';
import { Orbitron, Inter } from 'next/font/google';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#10131F',
  colorScheme: 'dark',
};

const display = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Triple A Studio — Expert AAA Game Development',
  description:
    'We are an AAA game development studio delivering high-end, production-ready games for PC, console, and mobile platforms.',
  metadataBase: new URL('https://triplea-studio.com'),
  icons: {
    icon: '/img/logo.png',
  },
  openGraph: {
    title: 'Triple A Studio — Expert AAA Game Development',
    description:
      'Full-cycle AAA game development, co-development, production support, and live operations.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-base-900 text-ink font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
