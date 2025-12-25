import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Sajal Vijayvargiya | Data Problem Solver',
  description: 'Portfolio of Sajal Vijayvargiya - Data Analyst & Business-Focused Problem Solver.',
};

import Gate from '@/components/ui/Gate';
import Cursor from '@/components/ui/Cursor';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Gate />
          <Cursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
