import './globals.css';

export const metadata = {
  title: 'James | Software Developer Portfolio',
  description: 'Full-Stack Software Engineer Portfolio & Tech Blog',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body 
        className="bg-slate-950 text-slate-100 font-sans antialiased selection:bg-teal-500 selection:text-white"
        suppressHydrationWarning
      >
        <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <a href="/" className="font-mono text-lg font-bold text-teal-400 hover:text-teal-300 transition-colors">
              &lt;James.Dev /&gt;
            </a>
            <nav className="hidden md:flex gap-8 text-sm text-slate-400 font-medium">
              <a href="/#about" className="hover:text-teal-400 transition-colors">About</a>
              <a href="/#skills" className="hover:text-teal-400 transition-colors">Skills</a>
              <a href="/#projects" className="hover:text-teal-400 transition-colors">Projects</a>
              <a href="/#articles" className="hover:text-teal-400 transition-colors">Articles</a>
              <a href="/#contact" className="hover:text-teal-400 transition-colors">Contact</a>
            </nav>
            <a href="/#contact" className="text-xs bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold px-4 py-2 rounded-full transition-all">
              Get in Touch
            </a>
          </div>
        </header>

        {children}

        <footer className="py-8 text-center text-xs text-slate-600 border-t border-slate-900">
          <p>© {new Date().getFullYear()} James. Built with Next.js &amp; Tailwind CSS.</p>
        </footer>
      </body>
    </html>
  );
}