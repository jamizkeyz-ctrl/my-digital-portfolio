import './globals.css';
import Link from 'next/link';
import MobileNav from '@/components/MobileNav';
import { siteConfig } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}.Dev`,
  },
  description: siteConfig.description,
  keywords: [
    'Full-Stack Developer',
    'Next.js Developer',
    'React Developer',
    'Supabase',
    'Node.js',
    'POS System',
    'Paystack Integration',
    'Software Developer Nigeria',
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: `${siteConfig.name}.Dev`,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: '#020617',
};

const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#articles', label: 'Articles' },
  { href: '/#contact', label: 'Contact' },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className="bg-slate-950 text-slate-100 font-sans antialiased selection:bg-teal-500 selection:text-white"
        suppressHydrationWarning
      >
        <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="font-mono text-lg font-bold text-teal-400 hover:text-teal-300 transition-colors">
              &lt;James.Dev /&gt;
            </Link>
            <nav className="hidden md:flex gap-8 text-sm text-slate-400 font-medium">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="hover:text-teal-400 transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/#contact"
              className="hidden md:inline-block text-xs bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold px-4 py-2 rounded-full transition-all"
            >
              Get in Touch
            </Link>
            <MobileNav links={navLinks} />
          </div>
        </header>

        {children}

        <footer className="py-8 text-center text-xs text-slate-600 border-t border-slate-900">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Built with Next.js &amp; Tailwind CSS.</p>
        </footer>
      </body>
    </html>
  );
}
