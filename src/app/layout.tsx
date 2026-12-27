import type { Metadata } from 'next';
import { profile } from '@/content/profile';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MotionProvider } from '@/components/motion';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Starfield } from '@/components/Starfield';
import { fontVariables } from './fonts';
import './globals.css';

// Runs before paint: opt in to reveal animations only when JS works and the
// visitor has not asked for reduced motion.
const boot = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion-ok")}catch(e){}`;

const siteUrl = process.env.SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.intro,
  openGraph: {
    type: 'website',
    siteName: profile.name,
    title: `${profile.name} | ${profile.role}`,
    description: profile.intro,
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${fontVariables} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="relative isolate flex min-h-full flex-col">
        <MotionProvider>
          <SmoothScroll />
          <Starfield density={260} />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
