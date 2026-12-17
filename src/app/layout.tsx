import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Manrope, DM_Mono } from 'next/font/google';
import './globals.css';

const headingFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const bodyFont = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const monoFont = DM_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['300', '400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Akshay Sharma — Digital Experience Developer',
  description: 'Full Stack Developer, creative developer and automation builder from Jaipur, India.',
  openGraph: {
    title: 'Akshay Sharma — Digital Experience Developer',
    description: 'Full Stack Developer, creative developer and automation builder from Jaipur, India.',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'AKSH.DEV',
    images: [{ url: `${process.env.NEXT_PUBLIC_SITE_URL}/og-image.png` }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Akshay Sharma — Digital Experience Developer',
    description: 'Full Stack Developer, creative developer and automation builder from Jaipur, India.',
    images: [`${process.env.NEXT_PUBLIC_SITE_URL}/og-image.png`],
  },
  robots: 'index, follow',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Akshay Sharma',
          url: process.env.NEXT_PUBLIC_SITE_URL,
          sameAs: [
            'https://www.linkedin.com/in/akshay-sharma006/',
            'https://github.com/akshay-sharma062',
            'https://wa.me/919929046909',
          ],
          jobTitle: 'Full Stack Developer',
          worksFor: { '@type': 'Organization', name: 'AKSH.DEV' },
          address: { '@type': 'PostalAddress', addressLocality: 'Jaipur', addressCountry: 'India' },
        }) }} />
      </head>
      <body style={{ fontFamily: 'var(--font-body)', background: 'var(--paper)', color: 'var(--ink)' }}>
        {children}
      </body>
    </html>
  );
}
