import { Instagram, Linkedin, Mail, Youtube } from 'lucide-react';

const navLinks = [
  { label: 'Vision', href: '#vision' },
  { label: 'Why Automation', href: '#why-automation' },
  { label: 'Services', href: '#services' },
  { label: 'Demonstrations', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

function XIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src="/AYVAN_1.png"
                alt="Ayvan Solutions logo"
                className="h-10 w-10 object-contain invert opacity-90"
              />
              <div>
                <div className="font-serif text-white text-sm tracking-[0.18em] uppercase">
                  Ayvan Solutions
                </div>
                <div className="font-sans text-xs text-gray-400 tracking-[0.15em] mt-1 uppercase">
                  Business Automation &amp; AI
                </div>
              </div>
            </div>
            <p className="font-sans text-sm text-gray-400 leading-relaxed max-w-sm">
              Workflow automation, WhatsApp and email systems, lead management, and practical AI solutions built to eliminate repetitive operational work.
            </p>
          </div>

          <div>
            <span className="text-xs tracking-[0.25em] uppercase text-gray-400 font-sans block mb-5">
              Navigation
            </span>
            <nav aria-label="Footer navigation" className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  className="text-xs text-gray-400 hover:text-white transition-colors font-sans tracking-wide w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <span className="text-xs tracking-[0.25em] uppercase text-gray-400 font-sans block mb-5">
              Contact
            </span>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@ayvansolutions.com"
                className="flex items-center gap-3 group w-fit"
              >
                <Mail size={14} className="text-gray-300 group-hover:text-white transition-colors" strokeWidth={1.5} />
                <span className="text-xs text-gray-300 group-hover:text-white transition-colors font-sans">
                  hello@ayvansolutions.com
                </span>
              </a>
              <a
                href="https://www.instagram.com/ayvansolutions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ayvan solutions on Instagram (@ayvansolutions)"
                className="flex items-center gap-3 group w-fit"
              >
                <Instagram size={14} className="text-gray-300 group-hover:text-white transition-colors" strokeWidth={1.5} />
                <span className="text-xs text-gray-300 group-hover:text-white transition-colors font-sans">
                  Ayvan solutions (@ayvansolutions)
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/ayvan-solutions-483b8b413/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Ayvan Solutions on LinkedIn"
                className="flex items-center gap-3 group w-fit"
              >
                <Linkedin size={14} className="text-gray-300 group-hover:text-white transition-colors" strokeWidth={1.5} />
                <span className="text-xs text-gray-300 group-hover:text-white transition-colors font-sans">
                  LinkedIn
                </span>
              </a>
              <a
                href="https://x.com/ayvan_solutions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Ayvan Solutions on X (@ayvan_solutions)"
                className="flex items-center gap-3 group w-fit"
              >
                <XIcon className="w-[14px] h-[14px] text-gray-300 group-hover:text-white transition-colors" />
                <span className="text-xs text-gray-300 group-hover:text-white transition-colors font-sans">
                  X (@ayvan_solutions)
                </span>
              </a>
              <a
                href="https://www.youtube.com/@AyvanSolutions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to Ayvan Solutions on YouTube (@AyvanSolutions)"
                className="flex items-center gap-3 group w-fit"
              >
                <Youtube size={14} className="text-gray-300 group-hover:text-white transition-colors" strokeWidth={1.5} />
                <span className="text-xs text-gray-300 group-hover:text-white transition-colors font-sans">
                  YouTube
                </span>
              </a>
              <p className="text-xs text-gray-500 font-sans leading-relaxed max-w-xs">
                Email us directly to discuss workflow automation, messaging systems, or AI-assisted operations.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-sans text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Ayvan Solutions. All rights reserved.
          </span>
          <span className="font-serif text-sm text-gray-400 italic">
            Own Your Time. Let Automation Handle the Rest.
          </span>
        </div>
      </div>
    </footer>
  );
}
