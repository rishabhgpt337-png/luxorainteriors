import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle } from 'lucide-react';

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

export default function Contact() {
  return (
    <section id="contact" className="py-36 md:py-44 bg-transparent relative border-t border-gold/10 overflow-hidden">
      {/* Low-opacity backdrop blur to make content legible against scrolling lines */}
      <div className="absolute inset-0 bg-cream-bg/20 backdrop-blur-[2px] pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        {/* Section Header */}
        <span className="text-[#A37F1A] uppercase tracking-[0.25em] text-[10px] font-bold mb-3 block">
          Get In Touch
        </span>
        <h2 className="font-serif text-4xl md:text-6xl text-charcoal tracking-wide mb-6 leading-tight font-extrabold">
          Ready for Your <br />
          <span className="italic text-gold">Interior Transformation?</span>
        </h2>
        <p className="text-charcoal-light text-sm md:text-base tracking-wide leading-relaxed mb-12 max-w-2xl mx-auto font-semibold">
          Connect with us instantly. Click below to start a direct consultation on WhatsApp or follow our daily project transformations in Mumbai.
        </p>

        {/* Action Card with Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="liquid-glass rounded-3xl p-8 md:p-12 border border-gold/20 shadow-[0_15px_40px_rgba(163,127,26,0.08)] max-w-2xl mx-auto mb-12"
        >
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10 w-full">
            <a
              href="https://wa.me/917021429682"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-full bg-gold text-white text-xs uppercase tracking-widest font-bold hover:bg-gold-hover transition-all duration-300 hover:shadow-[0_8px_25px_rgba(163,127,26,0.35)] cursor-pointer text-center"
            >
              <MessageCircle size={16} fill="white" />
              <span>Click Here to Get a Free Consultant</span>
            </a>
            
            <a
              href="https://www.instagram.com/luxora_mumbai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-full border border-gold bg-ivory/30 text-gold text-xs uppercase tracking-widest font-bold hover:bg-gold hover:text-white transition-all duration-300 hover:shadow-[0_6px_15px_rgba(163,127,26,0.2)] cursor-pointer text-center"
            >
              <Instagram size={14} className="text-gold" />
              <span>Follow @luxora_mumbai</span>
            </a>
          </div>

          <div className="w-full h-[1px] bg-gold/10 mb-10" />

          {/* Contact Details List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
            {/* Phone */}
            <a
              href="tel:+917021429682"
              className="flex items-center gap-4 group text-left max-w-xs"
            >
              <div className="w-12 h-12 rounded-xl border border-gold/25 group-hover:border-gold flex items-center justify-center text-gold transition-colors duration-300 bg-white/40 backdrop-blur-sm">
                <Phone size={18} />
              </div>
              <div>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold">Call Support</span>
                <span className="text-charcoal font-bold group-hover:text-gold transition-colors duration-300 tracking-wide text-sm">
                  +91 70214 29682
                </span>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:luxorainterior01@gmail.com"
              className="flex items-center gap-4 group text-left max-w-xs"
            >
              <div className="w-12 h-12 rounded-xl border border-gold/25 group-hover:border-gold flex items-center justify-center text-gold transition-colors duration-300 bg-white/40 backdrop-blur-sm">
                <Mail size={18} />
              </div>
              <div>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest block font-bold">Email Enquiries</span>
                <span className="text-charcoal font-bold group-hover:text-gold transition-colors duration-300 tracking-wide text-sm break-all">
                  luxorainterior01@gmail.com
                </span>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
