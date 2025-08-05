import type { Metadata } from 'next';
import { inter, primaryFont } from './fonts';
import '@/styles/globals.css';
import '@/styles/fonts.css';
import GoogleTagManager from '@/components/GoogleTagManager/GoogleTagManager';

export const metadata: Metadata = {
  title: 'VNSH Laser Strike System + FREE Camo Holster!',
  description: 'Laser Strike System + FREE Camo Holster!',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'VNSH Laser Strike System + FREE Camo Holster!',
    description: 'Laser Strike System + FREE Camo Holster!',
    type: 'website',
    images: [
      {
        url: '/favicon.png',
        width: 512,
        height: 512,
        alt: 'VNSH Laser Strike System + FREE Camo Holster!',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VNSH Laser Strike System + FREE Camo Holster!',
    description: 'Laser Strike System + FREE Camo Holster!',
    images: ['/favicon.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${primaryFont.variable} ${inter.variable}`}>
      <head>
        <link
          rel="preload"
          href="/fonts/stratumno1-black.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <GoogleTagManager />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
