import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { appleEase } from '../lib/motion';

const navLinks = [
  { label: 'Vision', href: '#vision' },
  { label: 'Services', href: '#services' },
  { label: 'Demonstrations', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (v) => {
    setScrolled(v > 48);
  });

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <header>
      <motion.nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
        style={{
          background: scrolled || menuOpen ? 'rgba(0, 0, 0, 0.92)' : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled || menuOpen ? 'blur(20px)' : 'none',
          borderBottom: scrolled || menuOpen ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid transparent',
        }}
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: appleEase }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => handleNav(e, '#home')}
            className="flex items-center gap-3 group shrink-0"
            aria-label="Ayvan Solutions — Back to top"
          >
            <img
              src="/AYVAN_1.png"
              alt="Ayvan Solutions logo"
              className="h-8 w-8 object-contain invert opacity-90 group-hover:opacity-100 transition-opacity shrink-0"
            />
            <span className="font-serif text-sm tracking-[0.2em] uppercase text-white/90 group-hover:text-white transition-colors hidden sm:block whitespace-nowrap">
              Ayvan Solutions
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="text-xs tracking-[0.18em] uppercase text-gray-400 hover:text-white transition-colors duration-300 font-sans py-1 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            onClick={(e) => handleNav(e, '#contact')}
            className="hidden lg:inline-flex items-center justify-center text-xs tracking-[0.18em] uppercase border border-white/25 hover:border-white hover:bg-white hover:text-black text-white px-5 py-2.5 transition-all duration-300 font-sans whitespace-nowrap shrink-0"
          >
            Get Started
          </a>

          <button
            type="button"
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 -mr-2 gap-1.5"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span
              className={`block w-5 h-px bg-white transition-transform duration-300 ${
                menuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`block w-5 h-px bg-white transition-opacity duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-5 h-px bg-white transition-transform duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-40 bg-black flex flex-col justify-between px-6 pt-28 pb-10 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="font-serif text-4xl font-light text-white/85 hover:text-white transition-colors border-b border-white/10 pb-4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.35, ease: appleEase }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="space-y-4">
              <a
                href="#contact"
                onClick={(e) => handleNav(e, '#contact')}
                className="w-full inline-flex items-center justify-center bg-white text-black py-4 text-xs tracking-[0.2em] uppercase font-medium font-sans"
              >
                Get Started
              </a>
              <a
                href="mailto:hello@ayvansolutions.com"
                className="block text-center text-xs tracking-[0.15em] text-gray-400 hover:text-white transition-colors font-sans"
              >
                hello@ayvansolutions.com
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
