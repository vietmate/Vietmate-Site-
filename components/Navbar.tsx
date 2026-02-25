
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    document.body.style.overflow = 'unset';
  }, [location]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    document.body.style.overflow = !isOpen ? 'hidden' : 'unset';
  };

  const navItems = [
    { label: 'Curated Tours', path: '/tours' },
    { label: 'Regions', path: '/#regions' },
    { label: 'Our Story', path: '/#our-story' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (path.startsWith('/#')) {
      const id = path.split('#')[1];
      if (location.pathname === '/') {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setIsOpen(false);
        }
      } else {
        // If on another page, let the navigation happen, Home.tsx will handle the scroll on mount
        setIsOpen(false);
      }
    }
  };

  return (
    <nav 
      className={`fixed w-full z-[60] transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-slate-100 py-3' : 'bg-white/50 backdrop-blur-md py-6'
      }`}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 group outline-none focus:ring-2 focus:ring-primary rounded-lg px-2 py-1">
            <span className="text-2xl font-black tracking-tighter uppercase transition-colors text-slate-900">
              Vietmate
            </span>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path || (item.path.startsWith('/#') && location.pathname === '/' && location.hash === `#${item.path.split('#')[1]}`);
              return (
                <Link 
                  key={item.label}
                  to={item.path} 
                  onClick={(e) => handleNavClick(e, item.path)}
                  className={`text-xs font-bold uppercase tracking-widest transition-all relative group ${
                    isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'
                  }`}
                >
                  {item.label}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${isActive ? 'w-full' : ''}`}></span>
                </Link>
              );
            })}
            <Link 
              to="/custom" 
              className="px-7 py-3 rounded-full transition-all font-bold text-[10px] uppercase tracking-widest shadow-lg flex items-center gap-2 group bg-primary hover:bg-slate-900 text-white shadow-primary/20"
            >
              Plan your trip <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={toggleMenu} 
              className="p-2 focus:outline-none rounded-xl transition-colors bg-slate-100 text-slate-900"
              aria-expanded={isOpen}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Mobile Menu */}
      <div className={`fixed inset-0 bg-slate-900 z-[70] transition-all duration-500 ease-in-out md:hidden ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
      }`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 h-20 border-b border-white/5">
             <div className="text-xl font-black text-white uppercase tracking-tighter">Vietmate</div>
             <button onClick={toggleMenu} className="p-3 bg-white/5 text-white rounded-xl"><X className="h-6 w-6" /></button>
          </div>
          
          <div className="flex-grow flex flex-col justify-center px-10 space-y-12">
            {navItems.map((item) => (
              <Link 
                key={item.label}
                to={item.path} 
                onClick={(e) => handleNavClick(e, item.path)}
                className="text-4xl font-black text-white uppercase tracking-tighter hover:text-primary transition-all"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/custom" className="text-4xl font-black text-primary uppercase tracking-tighter">Plan your trip</Link>
          </div>

          <div className="p-10 bg-black/20 space-y-4">
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest">Connect with us</p>
            <a href="mailto:hello@vietmate.com" className="block text-xl font-bold text-white hover:text-primary transition">hello@vietmate.com</a>
            <p className="text-slate-400 font-medium">+84 (0) 24 3942 9999</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
