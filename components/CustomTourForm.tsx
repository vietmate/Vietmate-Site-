
import React, { useState } from 'react';
import { Send, Users, Calendar, MapPin, Sparkles, Loader2, MessageSquare, Heart } from 'lucide-react';
import { Region } from '../types';
import { generateItineraryDraft } from '../services/geminiService';

const CustomTourForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [aiDraft, setAiDraft] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    groupSize: 10,
    duration: 7,
    regions: [] as string[],
    notes: ''
  });

  const handleRegionToggle = (region: string) => {
    setFormData(prev => ({
      ...prev,
      regions: prev.regions.includes(region)
        ? prev.regions.filter(r => r !== region)
        : [...prev.regions, region]
    }));
  };

  const handleGetAiDraft = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (formData.regions.length === 0) {
      alert("Please select at least one region for our AI to assist you.");
      return;
    }
    setLoading(true);
    try {
      const draft = await generateItineraryDraft({
        groupSize: formData.groupSize,
        regions: formData.regions,
        duration: formData.duration,
        notes: formData.notes
      });
      setAiDraft(draft);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your inquiry. A senior travel specialist will contact you within 24 hours.");
    setFormData({ fullName: '', email: '', groupSize: 10, duration: 7, regions: [], notes: '' });
    setAiDraft(null);
  };

  return (
    <section id="contact" className="py-24 lg:py-40 bg-accent" aria-labelledby="contact-heading">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 id="contact-heading" className="text-4xl md:text-6xl font-bold text-brand-dark tracking-tight mb-4 uppercase">
            Plan Your <span className="text-primary">Bespoke</span> Experience
          </h2>
          <p className="text-brand-muted text-xl max-w-xl mx-auto leading-relaxed font-medium">
            Share your vision, and our team will architect the perfect Vietnam itinerary for your group.
          </p>
        </div>

        <div className="bg-white rounded-[32px] p-8 md:p-16 shadow-sm border border-accent relative">
          <form onSubmit={handleSubmit} className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <label htmlFor="fullName" className="text-[13px] font-semibold text-brand-dark tracking-tight ml-1">Your Full Name</label>
                <input 
                  id="fullName"
                  type="text" required
                  className="w-full bg-accent border border-transparent rounded-[12px] px-6 py-4 focus:bg-white focus:border-primary/30 outline-none transition-all font-medium text-brand-dark"
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                  placeholder="e.g. Johnathan Smith"
                />
              </div>
              <div className="space-y-3">
                <label htmlFor="email" className="text-[13px] font-semibold text-brand-dark tracking-tight ml-1">Email Address</label>
                <input 
                  id="email"
                  type="email" required
                  className="w-full bg-accent border border-transparent rounded-[12px] px-6 py-4 focus:bg-white focus:border-primary/30 outline-none transition-all font-medium text-brand-dark"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[13px] font-semibold text-brand-dark tracking-tight flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" /> Group Size
                  </label>
                  <span className="text-primary font-bold text-sm">{formData.groupSize} Guests</span>
                </div>
                <input 
                  type="range" min="1" max="150" 
                  className="w-full h-1.5 bg-accent rounded-lg appearance-none cursor-pointer accent-primary"
                  value={formData.groupSize}
                  onChange={e => setFormData({...formData, groupSize: parseInt(e.target.value)})}
                />
              </div>

              <div className="space-y-3">
                <label htmlFor="duration" className="text-[13px] font-semibold text-brand-dark tracking-tight ml-1 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" /> Estimated Days
                </label>
                <input 
                  id="duration"
                  type="number" min="1" max="60"
                  className="w-full bg-accent border border-transparent rounded-[12px] px-6 py-4 focus:bg-white focus:border-primary/30 outline-none font-medium text-brand-dark"
                  value={formData.duration}
                  onChange={e => setFormData({...formData, duration: parseInt(e.target.value)})}
                />
              </div>
            </div>

            <div className="space-y-6">
              <label className="text-[13px] font-semibold text-brand-dark tracking-tight ml-1 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> Primary Interest Regions
              </label>
              <div className="flex flex-wrap gap-4">
                {[Region.NORTH, Region.CENTRAL, Region.SOUTH].map(region => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => handleRegionToggle(region)}
                    className={`px-8 py-3 rounded-full border transition-all text-[13px] font-semibold tracking-tight ${
                      formData.regions.includes(region) 
                      ? 'bg-primary border-primary text-white shadow-sm' 
                      : 'border-accent bg-accent text-brand-muted hover:border-brand-muted/30 hover:text-brand-dark'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label htmlFor="notes" className="text-[13px] font-semibold text-brand-dark tracking-tight ml-1 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-primary" /> Special Requirements
              </label>
              <textarea 
                id="notes"
                rows={4}
                className="w-full bg-accent border border-transparent rounded-[24px] p-8 focus:bg-white focus:border-primary/30 outline-none transition-all font-medium text-brand-dark resize-none shadow-inner"
                placeholder="Tell us about special occasions, dietary needs, or logistical complexities..."
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
              ></textarea>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-6">
              <button 
                type="submit"
                className="flex-grow bg-brand-dark text-white py-4 rounded-full font-bold text-[15px] hover:bg-brand-dark/90 transition-all flex items-center justify-center gap-3 shadow-sm active:scale-95"
              >
                SEND INQUIRY <Send className="w-4 h-4" />
              </button>
              
              <button 
                type="button"
                onClick={handleGetAiDraft}
                disabled={loading}
                className="sm:w-1/3 bg-white border border-accent text-primary py-4 rounded-full font-bold text-[15px] hover:bg-accent transition-all flex items-center justify-center gap-3 disabled:opacity-50 active:scale-95"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                AI PRE-PLAN
              </button>
            </div>
          </form>

          {aiDraft && (
            <article className="mt-16 p-10 bg-accent rounded-[24px] border border-primary/10 animate-fade-in">
              <div className="flex items-center gap-2 text-primary mb-6">
                <Sparkles className="w-5 h-5" />
                <h4 className="font-bold text-lg tracking-tight">Our AI's Initial Concept</h4>
              </div>
              <div className="text-brand-dark whitespace-pre-wrap text-[15px] leading-relaxed font-medium">
                {aiDraft}
              </div>
              <div className="mt-8 pt-8 border-t border-brand-dark/5">
                <p className="text-[12px] text-brand-muted font-medium text-center">
                  Draft generated by Gemini Intelligence. Refined by our human experts.
                </p>
              </div>
            </article>
          )}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-brand-muted font-bold text-xs uppercase tracking-[0.2em]">
            Immediate inquiry? <a href="mailto:hello@vietmate.com" className="text-primary hover:underline underline-offset-4 decoration-2">hello@vietmate.com</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CustomTourForm;