
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-32 pb-12" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-5 space-y-8">
            <Link to="/" className="inline-flex items-center space-x-3 group outline-none">
              <span className="text-3xl font-black tracking-tighter uppercase">Vietmate</span>
            </Link>
            <p className="text-slate-400 leading-relaxed text-lg font-medium max-w-sm">
              Architecture of the soul. Vietnam's premier specialist for large group travel, corporate retreats, and bespoke destination planning.
            </p>
            <div className="flex gap-4">
              <Link to="/custom" className="bg-primary hover:bg-white text-white hover:text-primary px-8 py-4 rounded-full transition-all font-bold text-xs uppercase tracking-widest flex items-center gap-2 group shadow-xl shadow-primary/10">
                GET A PROPOSAL <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em]">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-300 hover:text-primary transition-colors font-bold text-sm">Home</Link></li>
              <li><Link to="/tours" className="text-slate-300 hover:text-primary transition-colors font-bold text-sm">Curated Tours</Link></li>
              <li><Link to="/#our-story" className="text-slate-300 hover:text-primary transition-colors font-bold text-sm">Our Story</Link></li>
              <li><Link to="/custom" className="text-slate-300 hover:text-primary transition-colors font-bold text-sm">Bespoke Design</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em]">Regions</h4>
            <ul className="space-y-4">
              <li><Link to="/tours" className="text-slate-300 hover:text-primary transition-colors font-bold text-sm">North Vietnam</Link></li>
              <li><Link to="/tours" className="text-slate-300 hover:text-primary transition-colors font-bold text-sm">Central Vietnam</Link></li>
              <li><Link to="/tours" className="text-slate-300 hover:text-primary transition-colors font-bold text-sm">South Vietnam</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <h4 className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em]">Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-slate-300 font-medium text-sm">123 Ly Thai To, Hoan Kiem,<br/>Hanoi, Vietnam</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-slate-300 font-medium text-sm">+84 (0) 24 3942 9999</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:hello@vietmate.com" className="text-slate-300 hover:text-primary transition-colors font-medium text-sm">hello@vietmate.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.2em]">© {new Date().getFullYear()} VIETMATE. BUILT WITH HEART IN HANOI.</p>
          <div className="flex gap-10">
            <a href="#" className="text-slate-500 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-widest">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors text-[10px] font-bold uppercase tracking-widest">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
