import type { Metadata } from 'next';
import { IBM_Plex_Mono, Instrument_Sans, Syne } from 'next/font/google';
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
  title: 'Andrei Eroshenkov — Full-stack developer',
  description:
    'Open to internships and collaborations. Levi9 intern, Regional App Challenge winner, incoming BSc AI at JKU Linz. Relocating to Austria in September 2026.',
  authors: [{ name: 'Andrei Eroshenkov', url: 'https://github.com/ijustseen' }],
  keywords: [
    'Andrei Eroshenkov',
    'full-stack developer',
    'open to work',
    'JKU Linz',
    'React Native',
    'Next.js',
    'internship',
  ],
  openGraph: {
    title: 'Andrei Eroshenkov — Full-stack developer',
    description:
      'Practical experience at Levi9 and awarded hackathon products. Incoming AI bachelor at JKU Linz.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
