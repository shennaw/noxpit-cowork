import type { Metadata } from 'next';
import { Exo_2, Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

const exo2 = Exo_2({
  subsets: ['latin'],
  weight: ['400', '700', '800', '900'],
  variable: '--font-exo2',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NOXPIT - Spare Part Motor Berkualitas',
  description: 'Toko online dan offline yang menyediakan berbagai suku cadang motor berkualitas tinggi dengan harga terbaik.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${exo2.variable} ${inter.variable} antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
