import type { Metadata } from 'next';
import { Anton, Bebas_Neue, Space_Grotesk, IBM_Plex_Mono, Inter } from 'next/font/google';
import './globals.css';
import { TextureOverlay } from '@/components/ui/TextureOverlay';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { MatrixScreensaver } from '@/components/ui/MatrixScreensaver';
import { FullscreenFocusMode } from '@/components/timer/FullscreenFocusMode';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ChronoForm — Constructivist & 1970s Retro Productivity Machine',
  description:
    'An award-winning experimental web application combining Constructivist typography, 1970s Retro Futurism, Swiss Design, and Brutalist aesthetics with a high-performance Pomodoro timer engine, audio ecosystem, and focus analytics.',
  manifest: '/manifest.json',
  openGraph: {
    title: 'ChronoForm — Constructivist Productivity Machine',
    description: 'Experimental Pomodoro timer inspired by Constructivist design and 1970s retro graphic design.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${bebas.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} ${inter.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="theme-constructivism min-h-screen flex flex-col justify-between selection:bg-[var(--accent-primary)] selection:text-[var(--bg-primary)]">
        <TextureOverlay />
        <CommandPalette />
        <MatrixScreensaver />
        <FullscreenFocusMode />
        {children}
      </body>
    </html>
  );
}
