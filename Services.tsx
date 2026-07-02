import { motion } from 'framer-motion';
import { ChefHat, DoorOpen, Home, Paintbrush, Ruler, Briefcase } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <ChefHat size={28} className="text-gold" />,
      title: 'Modular Kitchen',
      desc: 'Sleek European layouts, soft-close Blum hardware, custom pantry accessories, and glossy glass shutter finishes tailored for high-end cooking.'
    },
    {
      icon: <DoorOpen size={28} className="text-gold" />,
      title: 'Wardrobe',
      desc: 'Walk-in closets, sliding lacquer-glass doors, drawer divider layouts, integrated mirror panels, and warm shelf-sensor profile lighting.'
    },
    {
      icon: <Home size={28} className="text-gold" />,
      title: 'Full Home Interior',
      desc: 'Complete turnkey architectural design. We coordinate space planning, false ceilings, custom paneling, smart automation, and color design.'
    },
    {
      icon: <Paintbrush size={28} className="text-gold" />,
      title: 'Renovation',
      desc: 'Premium structural transformations. We revamp older layouts into contemporary masterpieces, focusing on material selection.'
    },
    {
      icon: <Ruler size={28} className="text-gold" />,
      title: 'Civil Services',
      desc: 'Precision masonry, Italian marble laying, premium plumbing, electrical rewiring, waterproofing, and structural modifications.'
    },
    {
      icon: <Briefcase size={28} className="text-gold" />,
      title: 'Commercial Interior',
      desc: 'Ergonomic corporate offices, high-end retail boutique planning, and premium reception setups built to represent corporate prestige.'
    }
  ];

  return (
    <section id="services" className="py-36 md:py-44 bg-transparent relative border-t border-gold/10 overflow-hidden">
      {/* Low-opacity backdrop blur to make content legible against scrolling lines */}
      <div className="absolute inset-0 bg-cream-bg/20 backdrop-blur-[2px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-[#A37F1A] uppercase tracking-[0.25em] text-[10px] font-bold mb-3 block">
            Our Offerings
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-charcoal tracking-wide mb-4 font-extrabold">
            OUR SERVICES
          </h2>
          <div className="w-24 h-[1px] bg-gold mx-auto" />
        </div>

        {/* Services Grid (2x3 on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, idx) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="liquid-glass p-8 rounded-2xl border border-gold/15 hover:border-gold/50 gold-border-glow flex flex-col items-start group"
            >
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-white transition-all duration-500">
                <div className="group-hover:scale-110 group-hover:text-white transition-transform duration-300">
                  {svc.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl text-charcoal mb-4 tracking-wide group-hover:text-gold transition-colors duration-300 font-bold">
                {svc.title}
              </h3>

              {/* Description */}
              <p className="text-charcoal-light text-xs md:text-sm leading-relaxed tracking-wider font-semibold">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
