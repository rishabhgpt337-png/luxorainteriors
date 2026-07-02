import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function ClosingSection() {
  return (
    <section className="py-36 md:py-44 bg-transparent relative overflow-hidden border-t border-gold/10">
      {/* Low-opacity backdrop blur to make content legible against scrolling lines */}
      <div className="absolute inset-0 bg-cream-bg/20 backdrop-blur-[2px] pointer-events-none z-0" />

      {/* Decorative vertical lines and glows */}
      <div className="absolute inset-y-0 left-10 w-[1px] bg-gradient-to-b from-transparent via-gold/10 to-transparent hidden md:block" />
      <div className="absolute inset-y-0 right-10 w-[1px] bg-gradient-to-b from-transparent via-gold/10 to-transparent hidden md:block" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative py-12 px-6 md:px-16 liquid-glass border border-gold/25 rounded-3xl shadow-[0_15px_40px_rgba(163,127,26,0.08)]"
        >
          {/* Glowing corners */}
          <div className="absolute -top-[1px] -left-[1px] w-6 h-6 border-t-2 border-l-2 border-gold rounded-tl-xl" />
          <div className="absolute -top-[1px] -right-[1px] w-6 h-6 border-t-2 border-r-2 border-gold rounded-tr-xl" />
          <div className="absolute -bottom-[1px] -left-[1px] w-6 h-6 border-b-2 border-l-2 border-gold rounded-bl-xl" />
          <div className="absolute -bottom-[1px] -right-[1px] w-6 h-6 border-b-2 border-r-2 border-gold rounded-br-xl" />

          {/* Quote icon */}
          <div className="flex justify-center mb-8">
            <Quote size={40} className="text-gold opacity-75 animate-pulse" />
          </div>

          {/* Cinematic Copy */}
          <p className="font-serif text-2xl md:text-4xl text-charcoal tracking-wide leading-relaxed max-w-4xl mx-auto mb-6 font-extrabold">
            “From the functional demands of a commercial environment to the intricate comforts of a private home, this project showcases our versatile mastery.”
          </p>
          
          <p className="text-[#A37F1A] text-sm md:text-lg tracking-widest font-bold uppercase mb-4">
            We don't just complete projects; we future-proof them.
          </p>

          <p className="text-charcoal-light text-xs md:text-sm tracking-wider font-semibold max-w-2xl mx-auto leading-relaxed">
            If you are seeking design that is as functional as it is unforgettable, your search ends with Luxora.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
