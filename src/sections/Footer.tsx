import { Globe, Instagram, Facebook } from 'lucide-react';
import { useScrollTo } from '@/hooks/useScrollTo';

export function Footer() {
  const scrollTo = useScrollTo();

  const navItems = [
    { label: 'Home', target: 'top' },
    { label: 'About', target: 'about' },
    { label: 'Included', target: 'included' },
    { label: 'Contacts', target: 'contact' },
  ];

  return (
    <footer className="bg-mist border-t border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Wordmark */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group"
          >
            <Globe className="w-4 h-4 text-kimono/60 group-hover:text-lime transition-colors" />
            <span className="tracked-out text-kimono/80 group-hover:text-kimono transition-colors">
              JAPAN TOURS
            </span>
          </button>

          {/* Center Nav */}
          <div className="flex items-center gap-8">
           All Rights Reserved by Shahroz Pervez (2026)
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            <a
              href="#"
              className="text-kimono/30 hover:text-kimono/70 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-kimono/30 hover:text-kimono/70 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-kimono/30 hover:text-kimono/70 transition-colors"
              aria-label="Telegram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 4.5L2.5 11l7 2.5M21.5 4.5l-7 15-4.5-7M21.5 4.5L9.5 13.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
