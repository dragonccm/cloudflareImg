import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/lib/providers';
import { cn } from '@/lib/utils';

// Fonts
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-heading' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'MediaVault | Cloudflare Manager',
  description: 'Personal Admin Dashboard for Cloudflare Images & Stream',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased selection:bg-primary/20",
        inter.variable,
        spaceGrotesk.variable,
        jetbrainsMono.variable
      )}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
