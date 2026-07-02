import { motion } from 'framer-motion';
import { Award, Briefcase } from 'lucide-react';

export default function Team() {
  return (
    <section className="py-36 md:py-44 bg-transparent relative overflow-hidden border-t border-gold/10">
      {/* Low-opacity backdrop blur to make content legible against scrolling lines */}
      <div className="absolute inset-0 bg-cream-bg/20 backdrop-blur-[2px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[#A37F1A] uppercase tracking-[0.25em] text-[10px] font-bold mb-3 block">
            Creative Leadership
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-charcoal tracking-wide mb-4 font-extrabold">
            OUR TEAM
          </h2>
          <div className="w-24 h-[1px] bg-gold mx-auto" />
        </div>

        {/* Founder Profile Layout */}
        <div className="liquid-glass rounded-3xl p-8 md:p-12 border border-gold/15 shadow-[0_15px_40px_rgba(163,127,26,0.08)] max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Founder Photo Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="col-span-1 md:col-span-5 relative group"
            >
              {/* Luxury Frame Container */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border-2 border-gold/30 group-hover:border-gold transition-all duration-500 shadow-[0_10px_30px_rgba(163,127,26,0.1)]">
                <img
                  src="/founder.jpg"
                  alt="Mrs. Sakshi Waingankar"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 animate-fade-in"
                />
                {/* Luxury gradient overlay mask to fit the cream luxury aesthetic */}
                <div className="absolute inset-0 bg-gradient-to-t from-cream-bg/40 via-transparent to-transparent pointer-events-none" />
                
                {/* Subtle gold brand stamp in the corner */}
                <div className="absolute bottom-4 left-4 bg-charcoal/80 backdrop-blur-md px-3 py-1.5 rounded-md border border-gold/35 z-10">
                  <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-gold">LUXORA</span>
                </div>
              </div>
            </motion.div>

            {/* Profile Info Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="col-span-1 md:col-span-7 flex flex-col justify-center"
            >
              {/* Badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/25 text-[#A37F1A] text-[10px] uppercase tracking-wider font-bold">
                  <Briefcase size={12} />
                  Founder
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold/5 border border-gold/15 text-charcoal-light text-[10px] uppercase tracking-wider font-bold">
                  <Award size={12} className="text-gold" />
                  5+ Years Experience
                </span>
              </div>

              {/* Name & Role */}
              <h3 className="font-serif text-3xl md:text-4xl text-charcoal tracking-wide mb-1 font-extrabold">
                Mrs. Sakshi Waingankar
              </h3>
              <p className="text-[#A37F1A] text-xs uppercase tracking-widest font-bold mb-6">
                Founder & Creative Director
              </p>

              {/* Biography */}
              <p className="text-charcoal-light text-sm md:text-base leading-relaxed tracking-wider font-semibold mb-6">
                With over five years of extensive experience in the interior design sector, she provides the creative and professional leadership for the firm. Sakshi's vision drives Luxora's innovative process, ensuring that every residential and commercial project is defined by the meticulous choreography of color, texture, and shape, ensuring a unique and unforgettable spatial experience.
              </p>

              <div className="h-[1px] w-full bg-gold/10 mb-6" />

              {/* Founder quote */}
              <p className="text-charcoal text-xs italic tracking-wider font-bold">
                "Our designs are not just about visual extravagance; they are about choreographing colors, shapes, and textures to tell our clients' unique stories."
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
