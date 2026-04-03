import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Layout } from '@/components/Layout';
import { AuthGuard } from '@/components/AuthGuard';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'The Architectural Ledger: AMC Portal',
  description: 'A precision-engineered management suite for Annual Maintenance Contracts, Domain Assets, and Client Lifecycle Analysis.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body suppressHydrationWarning className="bg-background text-foreground font-sans antialiased">
        <AuthGuard>
          <Layout>{children}</Layout>
        </AuthGuard>
      </body>
    </html>
  );
}
