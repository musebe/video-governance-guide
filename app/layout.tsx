import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

/**
 * Metadata for SEO friendliness.
 * Focus: Automating Video Governance guide.
 */
export const metadata: Metadata = {
  title: 'Automating Video Governance: AI Moderation in Next.js',
  description:
    'A technical guide on building agentic video pipelines with Cloudinary and Next.js.',
};

/**
 * Root Layout (Next.js 16 Standard).
 * Following the Feature-Grouped approach and mandatory /src directory. [cite: 8, 9]
 * * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Child route segments.
 * @returns {JSX.Element} The rendered root layout shell.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className='scroll-smooth'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background`}
      >
        {children}
      </body>
    </html>
  );
}
