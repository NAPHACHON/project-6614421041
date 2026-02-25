import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'โรงหนังพี่ยิว - Cinema Booking',
  description: 'ระบบจองที่นั่งโรงหนัง',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <header className="sticky top-0 z-50 glass m-4 border-none">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-rose-500 tracking-tighter hover:scale-105 transition-transform">
              CINEMA<span className="text-white">BOOK</span>
            </Link>
            <div className="flex gap-2 items-center font-medium">
              <Link href="/" className="px-4 py-2 hover:bg-white/5 rounded-lg transition-all">Home</Link>
              <Link href="/admin" className="px-4 py-2 hover:bg-white/5 rounded-lg transition-all">จัดการหนัง</Link>
            </div>
          </nav>
        </header>
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="py-8 text-center text-sm text-neutral-500 border-t border-white/5">
          &copy; 2026 Cinema Booking System. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
