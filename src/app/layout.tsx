import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Manrope, DM_Mono } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { ThemeProvider } from '@/components/ThemeProvider';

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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://akshdev.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Akshay Sharma — AKSH.DEV | Full Stack, 3D Web & Automation Engineer',
  description:
    'Portfolio of Akshay Sharma, a Full Stack Developer and Automation Engineer in Jaipur, India crafting immersive 3D web experiences, Shopify storefronts, and intelligent workflows.',
  icons: {
    icon: '/brand/aksh-logo.jpg',
    shortcut: '/brand/aksh-logo.jpg',
    apple: '/brand/aksh-logo.jpg',
  },
  openGraph: {
    title: 'Akshay Sharma — AKSH.DEV | Digital Experience & Automation Studio',
    description:
      'Full Stack Developer & Automation Engineer building immersive 3D web experiences, scalable apps, and automated workflows.',
    url: siteUrl,
    siteName: 'AKSH.DEV',
    images: [{ url: '/brand/aksh-logo.jpg', width: 1024, height: 1024, alt: 'AKSH.DEV Logo' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Akshay Sharma — AKSH.DEV',
    description:
      'Full Stack Developer, Creative 3D Web Engineer & Automation Builder from Jaipur, India.',
    images: ['/brand/aksh-logo.jpg'],
  },
  robots: 'index, follow',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050505',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Akshay Sharma',
              url: siteUrl,
              sameAs: [
                'https://www.linkedin.com/in/akshay-sharma006/',
                'https://github.com/akshay-sharma062',
                'https://wa.me/919116165942',
              ],
              jobTitle: 'Full Stack Developer & Automation Engineer',
              worksFor: { '@type': 'Organization', name: 'AKSH.DEV' },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Jaipur',
                addressCountry: 'India',
              },
            }),
          }}
        />
      </head>
      <body style={{ fontFamily: 'var(--font-body)', background: 'var(--bg)', color: 'var(--ice)' }}>
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
