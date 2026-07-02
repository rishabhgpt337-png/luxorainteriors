import { motion } from 'framer-motion';
import { Target, Compass } from 'lucide-react';

export default function MissionVision() {
  return (
    <section className="py-36 md:py-44 bg-transparent relative overflow-hidden border-t border-gold/10">
      {/* Low-opacity backdrop blur to make content legible against scrolling lines */}
      <div className="absolute inset-0 bg-cream-bg/20 backdrop-blur-[2px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="liquid-glass rounded-3xl p-8 md:p-12 border-2 border-gold/15 hover:border-gold transition-all duration-500 flex flex-col justify-between group shadow-[0_15px_40px_rgba(163,127,26,0.08)]"
          >
            <div>
              {/* Header block with Icon */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
                  <Target size={22} className="group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-charcoal tracking-wide group-hover:text-gold transition-colors duration-300 font-extrabold">
                  OUR MISSION
                </h3>
              </div>
              
              {/* Statement */}
              <p className="text-charcoal-light text-sm md:text-base leading-relaxed tracking-wider font-semibold">
                “To design and deliver exceptional, high-performance interiors. We specialize in transforming both residential sanctuaries and commercial spaces. Our innovation lies in the meticulous choreography of color, texture, and shape, creating enduring environments that perfectly align with purpose and well-being.”
              </p>
            </div>
            
            <div className="w-full h-[1px] bg-gold/10 mt-10 group-hover:bg-gold/30 transition-all duration-500" />
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="liquid-glass rounded-3xl p-8 md:p-12 border-2 border-gold/15 hover:border-gold transition-all duration-500 flex flex-col justify-between group shadow-[0_15px_40px_rgba(163,127,26,0.08)]"
          >
            <div>
              {/* Header block with Icon */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
                  <Compass size={22} className="group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-serif text-2xl md:text-3xl text-charcoal tracking-wide group-hover:text-gold transition-colors duration-300 font-extrabold">
                  OUR VISION
                </h3>
              </div>
              
              {/* Statement */}
              <p className="text-charcoal-light text-sm md:text-base leading-relaxed tracking-wider font-semibold">
                “To be recognized globally as the premier, innovative design firm setting the standard for both residential and commercial interiors, where the intentional choreography of design elements transforms human experience and sustainable living.”
              </p>
            </div>

            <div className="w-full h-[1px] bg-gold/10 mt-10 group-hover:bg-gold/30 transition-all duration-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
