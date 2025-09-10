import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Rishikul Yogshala Kerala - Authentic Yoga Teacher Training in India',
  description: 'Join our transformative yoga teacher training programs in Kerala, India. 200HR, 300HR, and 500HR certifications available. Experience authentic yoga teachings in the spiritual heart of Kerala.',
  keywords: 'yoga teacher training, Kerala yoga school, yoga certification, India yoga retreat, authentic yoga, meditation training',
  authors: [{ name: 'Rishikul Yogshala Kerala' }],
  openGraph: {
    title: 'Rishikul Yogshala Kerala - Authentic Yoga Teacher Training',
    description: 'Transform your practice with our comprehensive yoga teacher training programs in beautiful Kerala, India.',
    type: 'website',
    locale: 'en_US',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.className} overflow-x-hidden`}>
        <Navigation />
        <main className="min-h-screen w-full overflow-x-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
