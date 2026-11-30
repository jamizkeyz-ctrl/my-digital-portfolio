'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function MobileNav({ links }) {
  const [open, setOpen] = useState(false);

  // Close the menu with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="p-2 -mr-2 text-slate-300 hover:text-brand-400 transition-colors"
      >
        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {open && (
        <nav
          id="mobile-menu"
          className="absolute top-16 left-0 right-0 bg-slate-950/95 backdrop-blur-md border-b border-slate-800"
        >
          <ul className="max-w-5xl mx-auto px-6 py-4 flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-slate-300 hover:text-brand-400 border-b border-slate-900 last:border-0 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="block text-center text-sm bg-brand-500 hover:bg-brand-400 text-slate-950 font-semibold px-4 py-2.5 rounded-full transition-all"
              >
                Get in Touch
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
