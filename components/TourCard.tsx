
import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { Tour } from '../types';

interface TourCardProps {
  tour: Tour;
}

const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800";
  };

  return (
    <div className="group bg-white rounded-[40px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full transform hover:-translate-y-2 hover:scale-[1.02]">
      <div className="relative h-72 overflow-hidden">
        <img 
          src={tour.imageUrl} 
          alt={tour.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
        <div className="absolute top-6 left-6">
          <span className="bg-white text-slate-900 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 shadow-xl">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            {tour.region}
          </span>
        </div>
        <div className="absolute bottom-6 left-6 flex items-end">
          <span className="text-white text-4xl font-black tracking-tighter leading-none">${tour.price}</span>
          <span className="text-slate-300 text-xs font-bold ml-2 mb-1 uppercase tracking-widest">/ pp</span>
        </div>
      </div>
      
      <div className="p-10 flex-grow flex flex-col">
        <div className="flex items-center gap-3 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-4">
          <Clock className="w-4 h-4" /> {tour.duration}
        </div>
        <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-primary transition-colors leading-tight">{tour.title}</h3>
        <p className="text-slate-500 text-md leading-relaxed line-clamp-2 mb-8">{tour.description}</p>
        
        <div className="mt-auto pt-8 border-t border-slate-100">
          <button className="w-full py-4 rounded-full bg-slate-900 text-white font-black text-sm uppercase tracking-widest hover:bg-primary transition-all flex items-center justify-center gap-3 group/btn shadow-xl shadow-slate-900/10">
            VIEW DETAILS <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourCard;
