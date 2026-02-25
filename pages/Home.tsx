
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ChevronRight, 
  Map, 
  ArrowRight, 
  Target, 
  Compass, 
  Quote,
  ChevronLeft,
  Heart,
  Coffee,
  Globe
} from 'lucide-react';
import CustomTourForm from '../components/CustomTourForm';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  const location = useLocation();

  const heroImages = [
    "https://images.unsplash.com/photo-1599708153386-62e24578967a?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1555932551-739772d80766?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1504457047772-27faf1c00561?auto=format&fit=crop&q=80&w=2000"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        // Small delay to allow for rendering and layout
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    }
  }, [location.hash]);

  const testimonials = [
    {
      quote: "Vietmate handled our 120-person retreat with absolute grace. Every detail was flawless.",
      author: "Global Tech Summit",
      role: "Annual Leadership Retreat",
      stats: "120 Guests • Ha Long Bay",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "The level of personalization for our 40-person design team was staggering. Truly off-the-grid locations.",
      author: "Nexus Design Studio",
      role: "Creative Off-site",
      stats: "40 Guests • Sapa Highlands",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "Organizing a destination wedding for 90 people is a nightmare. Vietmate made it a dream. Total mastery.",
      author: "Sarah & Victor",
      role: "Destination Wedding",
      stats: "90 Guests • Hoi An Ancient Town",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150"
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const regions = [
    {
      id: '01',
      name: 'North Vietnam',
      label: 'The Ancestral Highlands',
      desc: 'The misty peaks of Sapa and the emerald limestone silence of Ha Long Bay.',
      img: 'https://images.unsplash.com/photo-1504457047772-27faf1c00561?auto=format&fit=crop&q=80&w=800',
      accent: 'text-emerald-600',
      border: 'border-emerald-500/20'
    },
    {
      id: '02',
      name: 'Central Vietnam',
      label: 'The Imperial Meridian',
      desc: 'Silk-lit nights in ancient Hoi An and the royal citadels of Hue.',
      img: 'https://images.unsplash.com/photo-1559592442-9e54238a2e07?auto=format&fit=crop&q=80&w=800',
      accent: 'text-amber-600',
      border: 'border-amber-500/20'
    },
    {
      id: '03',
      name: 'South Vietnam',
      label: 'The Kinetic Pulse',
      desc: 'Neon Saigon skylines meeting the floating markets of the Mekong Delta.',
      img: 'https://images.unsplash.com/photo-1555932551-739772d80766?auto=format&fit=crop&q=80&w=800',
      accent: 'text-sky-600',
      border: 'border-sky-500/20'
    }
  ];

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800";
  };

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white" aria-label="Hero">
        <div className="absolute inset-0 z-0">
          {heroImages.map((img, idx) => (
            <img 
              key={img}
              src={img}
              alt="Beautiful Vietnam landscape"
              className={`absolute inset-0 w-full h-full object-cover animate-ken-burns scale-110 transition-opacity duration-1000 ease-in-out ${
                idx === currentHeroImage ? 'opacity-20' : 'opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full text-center px-6">
          <header className="max-w-5xl mx-auto animate-fade-in pt-12">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black tracking-[0.3em] uppercase mb-10 shadow-sm backdrop-blur-md">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              </div>
              <span className="animate-subtle-bounce inline-block">AUTHENTIC LOCAL TRAVEL PARTNER</span>
            </div>
            
            <div className="flex justify-center mb-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
              <div className="relative group">
                <div className="absolute inset-0 bg-red-600/10 blur-2xl rounded-full scale-150 group-hover:bg-red-600/20 transition-all duration-1000"></div>
                <svg viewBox="0 0 60 40" className="w-20 h-auto relative z-10 rounded-md shadow-2xl shadow-red-600/10 border border-slate-100">
                  <rect width="60" height="40" fill="#da251d" />
                  <polygon 
                    points="30,8 32.7,16.3 41.4,16.3 34.3,21.4 37.1,29.7 30,24.6 22.9,29.7 25.7,21.4 18.6,16.3 27.3,16.3" 
                    fill="#ffff00" 
                  />
                </svg>
              </div>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[0.9] mb-10 tracking-tighter text-slate-900 uppercase">
              Vietnam <br/>
              <span className="text-primary italic">Redefined.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-12 leading-relaxed max-w-2xl mx-auto font-medium">
              Real Vietnam travel, shaped by local insight and tailored to the experiences you care about most.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-20">
              <Link to="/custom" className="w-full sm:w-auto bg-primary hover:bg-primary-600 text-white px-10 py-5 rounded-full font-bold text-[11px] flex items-center justify-center gap-4 transition-all shadow-xl shadow-primary/20 group uppercase tracking-widest hover:scale-105 active:scale-95">
                START BESPOKE DESIGN <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/tours" className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-10 py-5 rounded-full font-bold text-[11px] flex items-center justify-center gap-2 transition-all shadow-sm uppercase tracking-widest hover:border-slate-300">
                EXPLORE CATALOG
              </Link>
            </div>
          </header>
        </div>
      </section>

      {/* Regions Section */}
      <section className="bg-slate-50 py-24 lg:py-32 border-y border-slate-100" id="regions">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-24">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest mb-6 border border-primary/20">
              <Compass className="w-3 h-3" /> Explore the Map
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase mb-6">Regional <span className="text-primary italic">Soul.</span></h2>
            <p className="text-slate-500 text-lg font-medium max-w-xl mx-auto">One nation, three soul-defining worlds. Architected for group discovery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {regions.map((region) => (
              <article key={region.id} className="group bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col transform hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={region.img} 
                    alt={`Beautiful landscape of ${region.name}`}
                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                    loading="lazy"
                    onError={handleImageError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent"></div>
                </div>
                
                <div className={`p-10 flex-grow flex flex-col border-t-4 ${region.border}`}>
                  <span className={`text-[10px] font-bold uppercase tracking-widest mb-3 block ${region.accent}`}>
                    {region.label}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-800 mb-4 tracking-tight uppercase">
                    {region.name}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
                    {region.desc}
                  </p>
                  <Link to="/tours" className="inline-flex items-center gap-2 text-slate-800 font-bold text-xs uppercase tracking-widest hover:text-primary transition-all group/link">
                    EXPLORE COLLECTION <ChevronRight className="w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24 bg-white" aria-label="Testimonials">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div className="text-center md:text-left mb-8 md:mb-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-widest mb-4 border border-emerald-100">
                <Heart className="w-3 h-3 fill-emerald-600" /> Client Success
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight uppercase">THE <span className="text-primary italic">VIETMATE</span> STANDARD</h2>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={prevSlide}
                className="p-4 rounded-full border border-slate-100 text-slate-400 hover:bg-slate-50 hover:text-primary transition-all active:scale-95"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextSlide}
                className="p-4 rounded-full border border-slate-100 text-slate-400 hover:bg-slate-50 hover:text-primary transition-all active:scale-95 shadow-sm"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="relative min-h-[300px]">
            {testimonials.map((t, idx) => (
              <div 
                key={idx} 
                className={`transition-all duration-700 ease-in-out absolute inset-0 ${
                  idx === currentSlide ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
                }`}
              >
                <div className="flex flex-col md:flex-row gap-12 items-start md:items-center">
                   <div className="relative flex-shrink-0">
                      <img 
                        src={t.avatar} 
                        alt={t.author} 
                        className="w-24 h-24 md:w-32 md:h-32 rounded-[32px] object-cover border-4 border-slate-50 shadow-xl"
                        loading="lazy"
                        onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150"; }}
                      />
                      <div className="absolute -bottom-4 -right-4 bg-primary text-white p-3 rounded-2xl shadow-lg">
                        <Quote className="w-6 h-6" />
                      </div>
                   </div>
                   <div className="flex-grow">
                      <blockquote className="text-2xl md:text-3xl font-medium text-slate-700 italic mb-8 leading-tight tracking-tight">
                        "{t.quote}"
                      </blockquote>
                      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                        <div>
                          <div className="text-slate-900 font-bold text-xl tracking-tight uppercase leading-none mb-1">{t.author}</div>
                          <div className="text-primary font-bold text-[10px] uppercase tracking-widest">{t.role}</div>
                        </div>
                        <div className="hidden md:block h-6 w-px bg-slate-200"></div>
                        <div className="text-slate-400 font-bold text-[9px] uppercase tracking-[0.2em]">
                          {t.stats}
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="our-story" className="py-24 lg:py-40 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Column 1: Editorial Image of Couple */}
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl bg-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&q=80&w=1000" 
                  alt="Asian couple enjoying a quiet moment while traveling"
                  className="w-full h-full object-cover transition-transform duration-[3000ms] hover:scale-110"
                  onError={handleImageError}
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-white p-10 rounded-[40px] shadow-2xl hidden md:block max-w-xs border border-slate-100">
                <Coffee className="w-10 h-10 text-primary mb-4" />
                <h4 className="text-xl font-black text-slate-900 uppercase mb-2">Mate Philosophy</h4>
                <p className="text-slate-500 text-sm leading-relaxed">We aren't just guides. We are your mates on the ground, sharing the hidden soul of our home.</p>
              </div>
            </div>

            {/* Column 2: Content */}
            <div className="space-y-10 order-1 lg:order-2">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest mb-6 border border-primary/20">
                  <Globe className="w-3 h-3" /> Our Roots
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter uppercase mb-8 leading-[0.9]">
                  BORN ON THE <br/>
                  <span className="text-primary italic">STREETS OF HANOI</span>
                </h2>
                <div className="space-y-6 text-slate-500 text-lg font-medium leading-relaxed">
                  <p>
                    Founded by Minh and Tam to bring the "soul" back to travel, Vietmate combines decades of local knowledge with a global outlook to ensure you feel the true heartbeat of Vietnam. Our story didn’t start in a boardroom; it began in the winding alleys of Hanoi and among the mist-covered peaks of the North. After years of exploring both iconic landmarks and best-kept secrets, our founders realized something was missing in the industry: genuine human connection.
                  </p>
                  <p>
                    Our philosophy is simple: we treat every guest like a mate and every journey like a masterpiece. Whether you’re traveling solo or in a group, the "Vietmate way" feels like exploring with an old friend who knows all the shortcuts.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-slate-200">
                 <div>
                    <h5 className="text-3xl font-black text-slate-900 mb-1 uppercase">15+</h5>
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Years of Expertise</p>
                 </div>
                 <div>
                    <h5 className="text-3xl font-black text-slate-900 mb-1 uppercase">100%</h5>
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Local Ownership</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact-section">
        <CustomTourForm />
      </section>
    </main>
  );
};

export default Home;
