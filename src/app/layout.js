import { Bricolage_Grotesque, Figtree } from 'next/font/google';
import { ToastContainer } from 'react-toastify';
import { AccountProvider } from '@/features/account/account-context';
import { Footer } from '@/features/nav/footer';
import { Navbar } from '@/features/nav/navbar';
import { ThemeScript } from '@/features/nav/theme-toggle';
import { siteUrl } from '@/lib/site';
import './globals.css';

const heading = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-heading' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });

const description = 'Compare tutors, see their real free times and book a trial lesson in under two minutes.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'MediQueue – find a tutor and book a time', template: '%s | MediQueue' },
  description,
  openGraph: { siteName: 'MediQueue', type: 'website' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <AccountProvider>
          <Navbar />
          <main id="content" className="flex-1">{children}</main>
          <Footer />
        </AccountProvider>
        <ToastContainer position="bottom-right" autoClose={4000} hideProgressBar />
      </body>
    </html>
  );
}
