import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono, Michroma, Syncopate } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { site } from '@data/site';
import '@/styles/globals.css';

const sans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-family',
  display: 'swap',
  preload: true,
});

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-serif-family',
  display: 'swap',
  preload: true,
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
});

const syncopate = Syncopate({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-syncopate',
  display: 'swap',
  preload: false,
});

const michroma = Michroma({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-michroma',
  display: 'swap',
  preload: false,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#030306',
};

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Websites for Small Businesses in Cape Town, Pay When You Love It`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL(site.url),
  icons: {
    icon: [
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-ZA"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${jetbrains.variable} ${syncopate.variable} ${michroma.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg font-sans text-gray-700">
        <ThemeProvider>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
