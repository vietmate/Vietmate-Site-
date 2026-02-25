
import React from 'react';
import { Heart, Umbrella, Diamond, Coffee, Camera, Music, Zap, Sparkles } from 'lucide-react';
import CustomTourForm from '../components/CustomTourForm';

const CustomTours: React.FC = () => {
  return (
    <div className="pt-32 bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-semibold tracking-tight mb-4 block">Bespoke Excellence</span>
            <h1 className="text-5xl md:text-7xl font-bold text-brand-dark mb-8 tracking-tight">Your Vision, Our <span className="text-primary">Expertise.</span></h1>
            <p className="text-xl text-brand-muted leading-relaxed mb-10 font-medium">
              At Vietmate, "Custom" isn't a buzzword. It's our DNA. We specialize in complex, high-stakes tour orchestration for large corporate entities, international wedding parties, and multi-generational family reunions.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Diamond className="text-primary w-5 h-5" />, text: "Luxury Accommodation Buyouts" },
                { icon: <Zap className="text-primary w-5 h-5" />, text: "Chartered Transportation" },
                { icon: <Music className="text-primary w-5 h-5" />, text: "Private Gala Event Planning" },
                { icon: <Umbrella className="text-primary w-5 h-5" />, text: "Dedicated On-Site Concierge" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 font-semibold text-brand-dark text-[15px]">
                  <div className="p-2 bg-accent rounded-lg">{item.icon}</div> 
                  {item.text}
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=1000" 
              alt="Luxury Vietnam Resort"
              className="rounded-[32px] shadow-sm relative z-10 border border-accent"
            />
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-accent py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tight mb-4">Limitless Possibilities</h2>
            <p className="text-brand-muted text-xl font-medium">If you can dream it in Vietnam, we can deliver it with scale.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Corporate Retreats", icon: <Coffee />, desc: "High-end team building with luxury facilities and seamless business coordination." },
              { title: "Destination Weddings", icon: <Heart />, desc: "Manage guest arrivals, boutique accommodation, and stunning beachfront venues." },
              { title: "Media & Film Tours", icon: <Camera />, desc: "Expert location scouting and complex logistical support for production crews." },
              { title: "Academic Groups", icon: <Sparkles />, desc: "Specialized itineraries focusing on culture, history, and social impact." }
            ].map((s, i) => (
              <div key={i} className="bg-white p-10 rounded-[24px] shadow-sm hover:shadow-md transition-all cursor-default group">
                <div className="text-primary mb-6">{s.icon}</div>
                <h3 className="text-xl font-bold text-brand-dark mb-3 tracking-tight">{s.title}</h3>
                <p className="text-brand-muted text-[15px] leading-relaxed font-medium">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CustomTourForm />
    </div>
  );
};

export default CustomTours;
