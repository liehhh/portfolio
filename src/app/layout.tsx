import type { Metadata, Viewport } from 'next';
import { Courier_Prime } from 'next/font/google';
import { profile, site } from '@/content/portfolio';
import { siteUrl } from '@/lib/site';
import './globals.css';

const courier = Courier_Prime({ subsets: ['latin', 'latin-ext'], weight: ['400', '700'], style: ['normal', 'italic'], variable: '--font-courier', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: site.title,
  description: site.description,
  applicationName: `${profile.name} — Portfolio`,
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  keywords: ['Full-stack developer', 'AI engineer', 'Real-time voice', 'TypeScript', 'React', 'Next.js', 'Electron', 'Tbilisi'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    siteName: profile.name,
    title: site.title,
    description: site.description,
    locale: 'en_US',
    firstName: 'Beka',
    lastName: 'Natchkebia',
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#2a2430',
};

// Restores the saved train on/off setting before first paint. Keep in sync with Layouts.tsx.
const themeScript = `try{var s=JSON.parse(localStorage.getItem('beka-layout'));if(s&&s.train===false)document.documentElement.dataset.train='off'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-train="on" className={courier.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
