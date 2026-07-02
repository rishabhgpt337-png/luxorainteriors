import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OngoingProjects from './components/OngoingProjects';
import About from './components/About';
import MissionVision from './components/MissionVision';
import Services from './components/Services';
import Team from './components/Team';
import InstagramFollow from './components/InstagramFollow';
import ClosingSection from './components/ClosingSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-cream-bg min-h-screen text-charcoal select-none selection:bg-gold selection:text-white relative overflow-x-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Part 1: Hero Section (Bold Visual Hook) */}
      <div className="relative z-10 overflow-hidden">
        {/* Blob 1: Top Right Gold */}
        <div className="absolute top-[5%] right-[-10%] w-[65vw] h-[65vw] max-w-[650px] max-h-[650px] bg-gradient-to-tr from-gold/22 to-yellow-100/5 blur-[120px] rounded-full mix-blend-multiply opacity-80 animate-float-slow pointer-events-none z-0" />
        
        <Hero />
      </div>

      {/* Part 2: Ongoing Projects Section (Build curiosity and premium atmosphere) */}
      <div className="relative z-10 overflow-hidden">
        {/* Blob 2: Top Left Warm Brown */}
        <div className="absolute top-[10%] left-[-15%] w-[55vw] h-[55vw] max-w-[550px] max-h-[550px] bg-gradient-to-tr from-amber-800/18 to-orange-100/5 blur-[130px] rounded-full mix-blend-multiply opacity-75 animate-float-reverse pointer-events-none z-0" />
        
        {/* Curve 1: Start section curves (Highly visible gold) */}
        <div className="absolute w-[200%] h-[300px] bottom-[-130px] left-[-50%] opacity-[0.28] animate-wave-lr pointer-events-none z-0">
          <svg className="w-full h-full" viewBox="0 0 2000 300" fill="none" preserveAspectRatio="none">
            <path d="M0,100 C400,20 800,180 1200,100 C1600,20 1800,150 2000,100" stroke="#D4AF37" strokeWidth="2.5" />
            <path d="M0,120 C380,40 820,160 1180,120 C1580,40 1780,170 2000,120" stroke="#A37F1A" strokeWidth="1.8" opacity="0.8" />
          </svg>
        </div>

        <OngoingProjects />
      </div>

      {/* Part 3: About Us & Mission (Reader introduction / explanatory content) */}
      <div className="relative z-10 overflow-hidden">
        {/* Blob 3: Middle Right Ivory/Gold */}
        <div className="absolute top-[5%] right-[-10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-gradient-to-tr from-gold/18 to-yellow-100/5 blur-[150px] rounded-full mix-blend-multiply opacity-80 animate-float-medium pointer-events-none z-0" />
        {/* Blob 4: Middle Left Warm Brown */}
        <div className="absolute bottom-[5%] left-[-12%] w-[60vw] h-[60vw] max-w-[650px] max-h-[650px] bg-gradient-to-tr from-amber-900/18 to-amber-700/5 blur-[140px] rounded-full mix-blend-multiply opacity-75 animate-float-slow pointer-events-none z-0" />

        <About />
        <MissionVision />

        {/* Curve 2: Middle section curves (Highly visible gold) */}
        <div className="absolute w-[200%] h-[300px] bottom-[-130px] left-[-50%] opacity-[0.28] animate-wave-rl pointer-events-none z-0">
          <svg className="w-full h-full" viewBox="0 0 2000 300" fill="none" preserveAspectRatio="none">
            <path d="M0,140 C300,50 700,220 1100,140 C1500,50 1700,190 2000,140" stroke="#D4AF37" strokeWidth="2.5" />
            <path d="M0,160 C320,70 680,200 1120,160 C1520,70 1680,200 2000,160" stroke="#A37F1A" strokeWidth="1.8" opacity="0.8" />
          </svg>
        </div>
      </div>

      {/* Part 4: Services Section */}
      <div className="relative z-10 overflow-hidden">
        <Services />
      </div>

      {/* Part 5: Team / Founder Section */}
      <div className="relative z-10 overflow-hidden">
        {/* Blob 5: Bottom Right Gold */}
        <div className="absolute top-[10%] right-[-8%] w-[65vw] h-[65vw] max-w-[700px] max-h-[700px] bg-gradient-to-tr from-gold/20 to-yellow-200/5 blur-[130px] rounded-full mix-blend-multiply opacity-80 animate-float-reverse pointer-events-none z-0" />
        
        <Team />
      </div>

      {/* Part 6: Instagram Follow & Closing Section */}
      <div className="relative z-10 overflow-hidden">
        {/* Blob 6: Bottom Left Cream */}
        <div className="absolute bottom-[2%] left-[-8%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-gradient-to-tr from-amber-800/15 to-[#FAF6EE]/5 blur-[140px] rounded-full mix-blend-multiply opacity-85 pointer-events-none z-0" />

        {/* Curve 3: End section curves (Highly visible gold) */}
        <div className="absolute w-[200%] h-[300px] bottom-[-130px] left-[-50%] opacity-[0.28] animate-wave-lr pointer-events-none z-0">
          <svg className="w-full h-full" viewBox="0 0 2000 300" fill="none" preserveAspectRatio="none">
            <path d="M0,110 C500,190 900,280 1300,110 C1700,190 1900,50 2000,110" stroke="#D4AF37" strokeWidth="2.5" />
            <path d="M0,130 C480,170 920,70 1280,130 C1680,170 1880,70 2000,130" stroke="#A37F1A" strokeWidth="1.8" opacity="0.8" />
          </svg>
        </div>

        <InstagramFollow />
        <ClosingSection />
      </div>

      {/* Part 8: Contact Section */}
      <div className="relative z-10 overflow-hidden">
        <Contact />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
