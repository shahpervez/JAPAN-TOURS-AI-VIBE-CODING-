import { useState, useEffect } from 'react';
import { Globe, Instagram, Facebook, Send, Menu, X } from 'lucide-react';
import { useScrollTo } from '@/hooks/useScrollTo';

export function Navigation() {
  const scrollTo = useScrollTo();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'About', target: 'about' },
    { label: 'Included', target: 'included' },
    { label: 'Contacts', target: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-500 ${
        scrolled ? 'bg-mist/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Wordmark */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group"
        >
          <Globe className="w-4 h-4 text-kimono/80 group-hover:text-lime transition-colors" />
          <span className="tracked-out text-kimono">JAPAN TOURS</span>
        </button>

        {/* Center Nav - Desktop */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => scrollTo(item.target)}
              className="nav-link-underline tracked-out text-kimono/70 hover:text-kimono transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => scrollTo('contact')}
            className="hidden md:block tracked-out text-kimono/90 border border-kimono/40 rounded-full px-6 py-2 hover:border-kimono hover:bg-gradient-to-t hover:from-[#E8A87C] hover:to-[#F5E8D3] hover:text-mist transition-all duration-300"
          >
            Book
          </button>

          {/* Social Icons - Desktop */}
          <div className="hidden lg:flex flex-col items-center gap-3 absolute right-6 top-1/2 -translate-y-1/2">
            <a href="#" className="text-kimono/30 hover:text-kimono/70 transition-colors" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-kimono/30 hover:text-kimono/70 transition-colors" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="text-kimono/30 hover:text-kimono/70 transition-colors" aria-label="Telegram">
              <Send className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-kimono"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-[72px] left-0 right-0 bg-mist/95 backdrop-blur-lg border-t border-white/10 md:hidden">
          <div className="flex flex-col items-center gap-6 py-8">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => {
                  scrollTo(item.target);
                  setMenuOpen(false);
                }}
                className="tracked-out text-kimono/80 hover:text-kimono transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                scrollTo('contact');
                setMenuOpen(false);
              }}
              className="tracked-out text-mist bg-cream rounded-full px-8 py-3 mt-2"
            >
              Book
            </button>
            <div className="flex items-center gap-6 mt-4">
              <a href="#" className="text-kimono/40 hover:text-kimono/70 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-kimono/40 hover:text-kimono/70 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-kimono/40 hover:text-kimono/70 transition-colors" aria-label="Telegram">
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
