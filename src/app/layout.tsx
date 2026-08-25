import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Instrument_Sans, Syne } from 'next/font/google';
import JsonLd from '@/components/JsonLd/JsonLd';
import { person, seo, siteUrl } from '@/content/site';
import './globals.scss';

const display = Syne({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-display',
});

const body = Instrument_Sans({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-body',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seo.title,
    template: '%s · Andrei Eroshenkov',
  },
  description: seo.description,
  applicationName: person.name,
  keywords: [
    'Andrei Eroshenkov',
    'Андрей Ерошенков',
    'ijustseen',
    'full-stack developer',
    'open to work',
    'JKU Linz',
    'Artificial Intelligence',
    'Linz',
    'Austria',
    'internship',
    'Next.js',
    'TypeScript',
    'React Native',
    'Supabase',
    'Levi9',
    'Regional App Challenge',
    'Novi Sad',
  ],
  authors: [{ name: person.name, url: person.githubUrl }],
  creator: person.name,
  publisher: person.name,
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'profile',
    url: siteUrl,
    siteName: person.name,
    title: seo.title,
    description: seo.description,
    locale: 'en_US',
    firstName: person.firstName,
    lastName: person.lastName,
    username: person.github,
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
    creator: `@${person.twitter}`,
    site: `@${person.twitter}`,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#090a08',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
