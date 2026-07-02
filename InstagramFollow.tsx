import { motion } from 'framer-motion';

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

export default function InstagramFollow() {
  return (
    <section className="py-36 md:py-44 bg-transparent relative overflow-hidden border-t border-gold/10">
      {/* Low-opacity backdrop blur to make content legible against scrolling lines */}
      <div className="absolute inset-0 bg-cream-bg/20 backdrop-blur-[2px] pointer-events-none z-0" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="liquid-glass rounded-3xl p-10 md:p-16 border border-gold/20 hover:border-gold/50 transition-all duration-500 shadow-[0_15px_40px_rgba(163,127,26,0.08)] text-center relative group"
        >
          {/* Subtle gold line accent */}
          <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          {/* Instagram Icon Badge */}
          <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center mx-auto mb-8 group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-500">
            <Instagram size={28} className="text-gold group-hover:text-white transition-colors duration-300" />
          </div>

          {/* Heading */}
          <h2 className="font-serif text-3xl md:text-5xl text-charcoal tracking-wide mb-6 max-w-3xl mx-auto leading-tight font-extrabold">
            Follow Us on Instagram to Get the <span className="text-gold italic font-serif">Best Info About Us</span>
          </h2>

          {/* Subtext */}
          <p className="text-charcoal-light text-sm md:text-base tracking-wider font-semibold mb-10 max-w-2xl mx-auto leading-relaxed">
            Daily updates, project photos, design inspiration, and behind-the-scenes work. See how we transform empty shells into luxury sanctuaries.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <a
              href="https://www.instagram.com/luxora_mumbai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border-2 border-gold text-gold hover:bg-gold hover:text-white text-xs uppercase tracking-widest font-bold transition-all duration-300 hover:shadow-[0_8px_25px_rgba(163,127,26,0.3)] bg-ivory/50"
            >
              <Instagram size={14} />
              <span>Follow @luxora_mumbai</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
