import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import '../styles/globals.css';

const inter = Inter({ subsets: ['latin'] });
const jetbrainsMono = JetBrains_Mono({
  weight: '700',
  subsets: ['latin'],
  variable: '--font-terminal',
});

const siteUrl = new URL('https://juho.page/');
const title = 'Juho - Software Engineer';
const description =
  "Explore Juho's web projects, including a browser-based AI image classifier, an ASCII art generator, and a tool that shows what websites can learn about you.";
const images = [
  {
    url: '/social-preview.png',
    width: 1200,
    height: 630,
    alt: title,
  },
];

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: siteUrl.hostname,
    locale: 'en_US',
    type: 'website',
    images,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${jetbrainsMono.variable} min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
