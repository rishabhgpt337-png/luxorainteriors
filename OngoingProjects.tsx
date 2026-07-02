import { useRef, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  image: string;
  desc: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Minimalist Walk-In Shower',
    image: '/uploaded_1.jpg',
    desc: 'Contemporary bathroom design with light marble wall tiling and custom glass framing'
  },
  {
    id: 2,
    title: 'Backlit Modular Display Cabinets',
    image: '/uploaded_5.jpg',
    desc: 'Bespoke cabinet unit featuring integrated ambient lighting and premium glass shelves'
  },
  {
    id: 3,
    title: 'Custom Wood Platform Bed Frame',
    image: '/uploaded_3.jpg',
    desc: 'Minimalist low-profile platform bed base crafted with premium wood grains'
  },
  {
    id: 4,
    title: 'Bespoke Bedroom Workspace Curation',
    image: '/uploaded_2.jpg',
    desc: 'Integrated modern study desk, open wooden shelves, and floor-to-ceiling windows'
  },
  {
    id: 5,
    title: 'High-Gloss Corridor Cabinetry',
    image: '/uploaded_4.jpg',
    desc: 'Reflective flat-panel passage wardrobes providing seamless, flush storage solutions'
  },
  {
    id: 6,
    title: 'Marble-Tiled Luxury Bathroom',
    image: '/uploaded_1.jpg',
    desc: 'Polished stone surface cladding with minimalist glass dividers and premium fixtures'
  },
  {
    id: 7,
    title: 'Minimalist Platform Bedroom Base',
    image: '/uploaded_3.jpg',
    desc: 'Zen-inspired custom bed framing incorporating flush natural wood finishes'
  },
  {
    id: 8,
    title: 'Integrated Interior Glass Shelving',
    image: '/uploaded_5.jpg',
    desc: 'Curated architectural storage unit with warm, soft-focus display backlighting'
  },
  {
    id: 9,
    title: 'Reflective Wardrobe Corridor Walkway',
    image: '/uploaded_4.jpg',
    desc: 'Sleek storage alignment with high-gloss panels leading to a balcony entryway'
  },
  {
    id: 10,
    title: 'Low-Profile Platform Bed Architecture',
    image: '/uploaded_3.jpg',
    desc: 'Low-slung master bed layout featuring matching accent floor panels'
  },
  {
    id: 11,
    title: 'Modern Workstation Bedchamber Setup',
    image: '/uploaded_2.jpg',
    desc: 'Multi-functional room plan highlighting floating storage shelves and workspace'
  }
];

export default function OngoingProjects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Duplicated list of projects to ensure a seamless infinite scrolling effect
  const duplicatedProjects = [...projects, ...projects];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number;

    const scroll = () => {
      if (!isHovered) {
        container.scrollLeft += 2.4; // Faster eye-catching scroll speed
        
        // Wrap around seamlessly
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  const handleManualScroll = (direction: 'left' | 'right') => {
    const container = containerRef.current;
    if (!container) return;

    const scrollOffset = 380;
    const currentScroll = container.scrollLeft;
    
    let targetScroll = direction === 'left' 
      ? currentScroll - scrollOffset 
      : currentScroll + scrollOffset;

    // Handle bounds for manual clicks
    if (targetScroll < 0) {
      targetScroll = (container.scrollWidth / 2) - scrollOffset;
    } else if (targetScroll >= container.scrollWidth / 2) {
      targetScroll = 0;
    }

    container.scrollTo({
      left: targetScroll,
      behavior: 'smooth'
    });
  };

  return (
    <section id="portfolio" className="py-36 md:py-44 bg-transparent relative overflow-hidden border-t border-gold/10">
      {/* Low-opacity backdrop blur to make content legible against scrolling lines */}
      <div className="absolute inset-0 bg-cream-bg/20 backdrop-blur-[2px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header and Manual Arrows */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[#A37F1A] uppercase tracking-[0.25em] text-[10px] font-bold mb-3 block">
              In-Progress Transformations
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-charcoal tracking-wide font-extrabold">
              ONGOING PROJECTS
            </h2>
            <p className="text-charcoal-light text-xs md:text-sm tracking-wider font-semibold mt-2">
              Step inside our luxury project transformations across Mumbai's premium residences.
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => handleManualScroll('left')}
              className="w-12 h-12 rounded-full border border-gold/60 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all duration-300 hover:shadow-[0_4px_15px_rgba(163,127,26,0.2)] cursor-pointer bg-ivory/50"
              aria-label="Scroll Left"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => handleManualScroll('right')}
              className="w-12 h-12 rounded-full border border-gold/60 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-all duration-300 hover:shadow-[0_4px_15px_rgba(163,127,26,0.2)] cursor-pointer bg-ivory/50"
              aria-label="Scroll Right"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Scrolling Gallery Container */}
        <div
          ref={containerRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-8 cursor-grab active:cursor-grabbing"
        >
          {duplicatedProjects.map((proj, idx) => (
            <div
              key={`${proj.id}-${idx}`}
              className="flex-shrink-0 w-80 md:w-96 rounded-2xl overflow-hidden relative group liquid-glass border border-gold/15 hover:border-gold/50"
            >
              {/* Image Container with Zoom effect (Vertical Portrait layout) */}
              <div className="relative aspect-[3/4] overflow-hidden bg-cream-bg/30 flex items-center justify-center border-b border-gold/10">
                {proj.image ? (
                  <>
                    <img
                      src={proj.image}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    {/* Warm luxury gold-bronze gradient overlay directly to the image */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-gold/25 via-transparent to-amber-950/20 mix-blend-multiply opacity-90 transition-opacity duration-300" />
                  </>
                ) : (
                  <div className="w-full h-full bg-[#FAF6EE]/40 flex flex-col items-center justify-center p-6 text-center select-none">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-[#A37F1A] font-extrabold mb-1">LUXORA DESIGN</span>
                    <span className="text-[10px] text-gray-600 font-extrabold">Concept Finalized</span>
                    <span className="text-[9px] text-gray-500 font-light mt-1">Real Photo Coming Soon</span>
                  </div>
                )}
              </div>

              {/* Card Details */}
              <div className="p-6 relative z-10">
                <span className="text-[9px] uppercase tracking-widest text-[#A37F1A] font-bold mb-1 block">
                  Project {proj.id <= 11 ? proj.id : proj.id - 11}
                </span>
                <h3 className="font-serif text-lg md:text-xl text-charcoal tracking-wide mb-2 group-hover:text-gold transition-colors duration-300 font-bold">
                  {proj.title}
                </h3>
                <p className="text-charcoal-light text-xs tracking-wider leading-relaxed font-semibold">
                  {proj.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
