import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'liquid-glass-nav py-3 border-b border-gold/25' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center gap-3">
        {/* Centered Logo Signature */}
        <a href="#home" className="flex flex-col items-center gap-1 group">
          <span className="font-serif text-3xl md:text-4xl tracking-[0.25em] font-extrabold text-charcoal group-hover:text-gold transition-colors duration-300 relative drop-shadow-[0_2px_10px_rgba(163,127,26,0.15)] select-none">
            LUXORA
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-16 h-[2px] bg-gold group-hover:w-28 transition-all duration-300 shadow-[0_0_8px_rgba(163,127,26,0.7)]" />
          </span>
          <span className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-gray-500 font-semibold mt-2.5">
            Luxury Interior & Space Design
          </span>
        </a>

        {/* Navigation Row */}
        <div className="flex items-center justify-between w-full lg:justify-center border-t border-gold/10 pt-3 mt-1.5">
          {/* Balanced Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[10px] uppercase tracking-[0.2em] text-charcoal hover:text-gold hover:underline underline-offset-4 decoration-gold/50 transition-all duration-300 font-bold"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA (Absolute float on desktop) */}
          <div className="hidden lg:block absolute right-12 top-6">
            <a
              href="#contact"
              className="px-5 py-2 rounded-full border border-gold/60 bg-cream-bg/40 text-gold text-[10px] uppercase tracking-widest hover:bg-gold hover:text-white transition-all duration-300 font-bold shadow-[0_2px_8px_rgba(163,127,26,0.05)]"
            >
              Consultation
            </a>
          </div>

          {/* Mobile menu toggle */}
          <div className="lg:hidden flex justify-between w-full items-center px-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-bold">MENU</span>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-charcoal hover:text-gold transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-[110px] bg-[#FAF6EE] z-40 flex flex-col px-8 py-12 gap-8 border-t border-gold/20 animate-fade-in text-center shadow-lg">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-serif text-charcoal hover:text-gold transition-colors tracking-wide"
            >
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center px-6 py-3 rounded-full border border-gold text-gold text-xs uppercase tracking-widest hover:bg-gold hover:text-white transition-all duration-300 font-bold mt-4"
          >
            Get Free Consultation
          </a>
        </div>
      )}
    </nav>
  );
}
