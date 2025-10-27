import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-heading' });

export const metadata: Metadata = {
  title: 'AtlasRoam Travel Guide',
  description:
    'Design immersive journeys with curated destinations, signature itineraries, and insider insights from AtlasRoam travel designers.',
  keywords: ['travel guide', 'itinerary planning', 'destinations', 'travel tips']
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.className} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
