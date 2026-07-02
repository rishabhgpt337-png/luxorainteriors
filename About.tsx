import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-36 md:py-44 bg-transparent relative border-t border-gold/10 overflow-hidden">
      {/* Low-opacity backdrop blur to make content legible against scrolling lines */}
      <div className="absolute inset-0 bg-cream-bg/20 backdrop-blur-[2px] pointer-events-none z-0" />
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 blur-[130px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Column 1: About Us Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="liquid-glass rounded-3xl p-8 md:p-12 border border-gold/15 hover:border-gold/50 hover:shadow-[0_15px_40px_rgba(163,127,26,0.12)] flex flex-col justify-between group"
          >
            <div>
              <span className="text-gold uppercase tracking-[0.25em] text-[10px] font-bold mb-3 block">
                Philosophy
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-charcoal tracking-wide mb-8 group-hover:text-gold transition-colors duration-300 font-extrabold">
                ABOUT US
              </h2>
              <p className="text-charcoal-light text-sm md:text-base leading-relaxed tracking-wider font-semibold">
                At Luxora, our design philosophy is rooted in versatility and client collaboration. We excel in delivering bespoke solutions for both homes and businesses. Our experience in both the residential and commercial sectors ensures we understand the unique demands of each space, resulting in timeless and practical designs that truly reflect our clients' goals.
              </p>
            </div>
            <div className="w-12 h-[1px] bg-gold/50 mt-8 group-hover:w-24 transition-all duration-500" />
          </motion.div>

          {/* Column 2: Innovative Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="liquid-glass rounded-3xl p-8 md:p-12 border border-gold/15 hover:border-gold/50 hover:shadow-[0_15px_40px_rgba(163,127,26,0.12)] flex flex-col justify-between group"
          >
            <div>
              <span className="text-gold uppercase tracking-[0.25em] text-[10px] font-bold mb-3 block">
                Aesthetics
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-charcoal tracking-wide mb-8 group-hover:text-gold transition-colors duration-300 font-extrabold">
                INNOVATIVE
              </h2>
              <p className="text-charcoal-light text-sm md:text-base leading-relaxed tracking-wider font-semibold">
                Luxora defines interiors through an innovative design language where colors, textures, and shapes are meticulously choreographed. We deliver transformative results for both residential and commercial projects by treating every space as a sensory canvas, ensuring a unique and unforgettable spatial experience.
              </p>
            </div>
            <div className="w-12 h-[1px] bg-gold/50 mt-8 group-hover:w-24 transition-all duration-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
