import type { Metadata } from 'next';
import { Instrument_Serif, DM_Sans, DM_Mono } from 'next/font/google';
import './globals.css';

const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--serif' });
const sans = DM_Sans({ subsets: ['latin'], variable: '--sans' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--mono' });

export const metadata: Metadata = { title: 'Maya Park — Product designer' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
