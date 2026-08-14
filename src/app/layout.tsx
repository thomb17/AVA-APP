import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { inter, playfair } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'AVA Coach — Plateforme coach sportif multi-wearable',
  description:
    "La plateforme independante pour coachs endurance qui gardent leurs donnees quoi qu'il arrive. Multi-wearable, souveraine, sans dependance.",
  metadataBase: new URL('https://myava.health'),
  openGraph: {
    title: 'AVA Coach — Plateforme coach sportif multi-wearable',
    description:
      "La plateforme independante pour coachs endurance qui gardent leurs donnees quoi qu'il arrive.",
    locale: 'fr_FR',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
