import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ksamil Azure | Luxury Resort & Restaurant – Ksamil, Albania',
  description:
    'Experience Mediterranean luxury at Ksamil Azure — a boutique beach resort with fine dining, private bungalows, and exclusive boat tours along the Albanian Riviera.',
  keywords: 'Ksamil, Albania, luxury resort, beach bungalows, Mediterranean restaurant, boat tours, Albanian Riviera',
  openGraph: {
    title: 'Ksamil Azure | Luxury Resort & Restaurant',
    description: 'Boutique beach resort, Mediterranean dining & island boat tours in Ksamil, Albania.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
