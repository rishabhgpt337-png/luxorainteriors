import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-cream-bg py-36 md:py-44">
      {/* Background Image with heavy Gaussian blur to look like abstract color field/bokeh atmosphere */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 0.45 }}
          transition={{ duration: 2.5, ease: 'easeOut' }}
          className="w-full h-full blur-[70px] md:blur-[100px] scale-110"
        >
          <img
            src="/villa_entrance.png"
            alt="Luxury Villa Entrance Design"
            className="w-full h-full object-cover"
          />
        </motion.div>
        {/* Colorful gradient overlay directly to the background image for maximum eye-catching luxury look */}
        <div className="absolute inset-0 bg-gradient-to-tr from-gold/35 via-[#FAF6EE]/50 to-amber-900/40 mix-blend-multiply z-10" />
        {/* Ivory gradient overlay to ensure clean contrast on light theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-cream-bg/95 via-cream-bg/75 to-cream-bg z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-light blur-[200px] rounded-full pointer-events-none z-10 animate-pulse" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          {/* Badge */}
          <span className="text-[#A37F1A] uppercase tracking-[0.3em] text-[9px] sm:text-[10px] font-bold mb-8 bg-gold/10 px-6 py-2.5 rounded-full border border-gold/25 shadow-[0_4px_20px_rgba(163,127,26,0.06)] backdrop-blur-md">
            MUMBAI’S PREMIER INTERIOR DESIGN STUDIO
          </span>

          {/* Heading */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-charcoal tracking-wide leading-[1.1] mb-8 font-extrabold select-none">
            Residential and <br />
            <span className="text-gold font-serif italic relative font-extrabold drop-shadow-[0_1px_2px_rgba(163,127,26,0.1)]">
              Commercial Spaces
              <span className="absolute bottom-1.5 left-0 w-full h-[2px] bg-gold/30 blur-[1px]"></span>
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-charcoal-light text-xs sm:text-sm md:text-base tracking-[0.12em] font-medium mb-14 max-w-2xl leading-relaxed uppercase">
            Bespoke interior curation for homes &amp; businesses <br className="hidden sm:inline" />
            <span className="text-[#A37F1A] font-bold">5+ Years of Versatile Architectural Excellence</span>
          </p>

          {/* CTA Action */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="https://wa.me/917021429682"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-gold text-white text-[10px] uppercase tracking-widest font-bold hover:bg-gold-hover transition-all duration-500 hover:shadow-[0_12px_35px_rgba(163,127,26,0.45)] hover:-translate-y-0.5 text-center group cursor-pointer border border-gold-bright/35"
            >
              <MessageCircle size={14} fill="white" className="group-hover:scale-110 transition-transform duration-300" />
              <span>Request Direct Consultation</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Elegant scroll down indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-[9px] uppercase tracking-[0.25em] text-gray-400">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1.5 h-1.5 bg-gold rounded-full"
        />
      </div>
    </section>
  );
}
