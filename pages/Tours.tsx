
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { RIGID_TOURS } from '../constants';
import TourCard from '../components/TourCard';
import CustomTourForm from '../components/CustomTourForm';
import { Search } from 'lucide-react';

const Tours: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const regions = ['All', 'North Vietnam', 'Central Vietnam', 'South Vietnam'];

  const filteredTours = RIGID_TOURS.filter(tour => {
    const matchesRegion = filter === 'All' || tour.region === filter;
    const matchesSearch = tour.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tour.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <main className="pt-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <header className="mb-20 text-center lg:text-left">
          <h1 className="text-5xl md:text-7xl font-bold text-brand-dark tracking-tight mb-6">
            Curated <span className="text-primary">Collections</span>
          </h1>
          <p className="text-brand-muted text-xl max-w-2xl font-medium leading-relaxed">
            Ready-to-book itineraries that capture the timeless essence of Vietnam. Perfect for smaller groups or travelers looking for a defined starting point.
          </p>
        </header>

        {/* Search & Filter Bar */}
        <div className="sticky top-24 z-30 bg-white/80 backdrop-blur-xl border border-accent p-4 rounded-[24px] mb-16 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="relative flex-grow w-full group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-muted group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search destinations..." 
                className="w-full pl-16 pr-6 py-4 bg-accent rounded-[16px] border border-transparent focus:bg-white focus:border-primary/20 outline-none transition-all font-medium text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2 w-full lg:w-auto overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              {regions.map(r => (
                <button
                  key={r}
                  onClick={() => setFilter(r)}
                  className={`px-6 py-4 rounded-[16px] whitespace-nowrap font-semibold text-[13px] transition-all ${
                    filter === r 
                    ? 'bg-primary text-white shadow-sm' 
                    : 'bg-accent text-brand-muted hover:bg-accent/80 hover:text-brand-dark'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tour Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10" aria-label="Available Tours">
          {filteredTours.map(tour => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </section>

        {filteredTours.length === 0 && (
          <div className="text-center py-40 bg-accent rounded-[60px] border-2 border-dashed border-brand-muted/20">
            <div className="max-w-xs mx-auto">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-6 h-6 text-brand-muted" />
              </div>
              <h3 className="text-lg font-bold text-brand-dark uppercase mb-2">No journeys found</h3>
              <p className="text-brand-muted text-sm">Try adjusting your filters or search keywords.</p>
            </div>
          </div>
        )}

        {/* Bespoke Promo */}
        <section className="mt-32 p-12 lg:p-24 rounded-[60px] bg-brand-dark text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 blur-[120px] rounded-full"></div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl lg:text-6xl font-black tracking-tighter mb-8 uppercase leading-none">Craving <br/><span className="text-primary italic">Absolute</span> Customization?</h2>
            <p className="text-brand-muted text-lg mb-10 leading-relaxed font-medium">
              If our catalog doesn't quite fit your vision, we invite you to design something entirely unique with our master planners.
            </p>
            <Link to="/custom" className="inline-flex items-center gap-4 bg-primary text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all shadow-2xl shadow-primary/20 active:scale-95">
              REQUEST BESPOKE PACKAGING
            </Link>
          </div>
        </section>
      </div>
      
      <CustomTourForm />
    </main>
  );
};

export default Tours;
