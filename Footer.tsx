import { MapPin } from 'lucide-react';

const Instagram = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-cream-bg border-t border-gold/15 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand/Location */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <span className="font-serif text-xl tracking-[0.2em] font-extrabold text-charcoal">LUXORA</span>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <MapPin size={12} className="text-gold" />
            <span>Mumbai, Maharashtra, India</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-xs uppercase tracking-widest text-charcoal-light">
          <a href="#portfolio" className="hover:text-gold transition-colors duration-300 font-semibold">
            Portfolio
          </a>
          <a href="#services" className="hover:text-gold transition-colors duration-300 font-semibold">
            Services
          </a>
          <a href="#about" className="hover:text-gold transition-colors duration-300 font-semibold">
            About
          </a>
          <a
            href="https://www.instagram.com/luxora_mumbai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-gold transition-colors duration-300 font-semibold"
          >
            <Instagram size={12} className="text-gold" />
            @luxora_mumbai
          </a>
        </div>

        {/* Copyright */}
        <div className="text-[10px] uppercase tracking-widest text-gray-500 text-center md:text-right">
          <span>&copy; 2026 LUXORA — Luxury Interior & Space Design. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
