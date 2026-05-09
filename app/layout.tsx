// Hoved-layout for TrenFotball – wrapper alle sider
// Inkluderer Inter-font, Navbar og globale stiler

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TrenFotball – Planlegg fotballtrening på minutter',
  description:
    'Profesjonelle fotballøvelser for alle aldersgrupper. Finn, filtrer og vis øvelser til laget ditt – gratis og uten innlogging.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-dvh flex flex-col bg-[#040202] relative">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
