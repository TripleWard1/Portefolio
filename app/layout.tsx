import './globals.css';
import type { Metadata } from 'next';
import { IBM_Plex_Serif, Inter } from 'next/font/google';

const serif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://example.vercel.app'),
  title: {
    default: 'Portfólio Institucional · Economia & Turismo',
    template: '%s · Portfólio Institucional',
  },
  description:
    'Plataforma editorial premium para apresentação de projetos em turismo e desenvolvimento territorial.',
  openGraph: {
    type: 'website',
    title: 'Portfólio Institucional · Economia & Turismo',
    description:
      'Projetos, financiamento, produtos turísticos e parcerias institucionais.',
    images: [
      {
        url: 'https://i.imgur.com/SvJ4bdR.jpeg',
        width: 1600,
        height: 900,
        alt: 'Capa editorial',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portfólio Institucional · Economia & Turismo',
    images: ['https://i.imgur.com/SvJ4bdR.jpeg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
