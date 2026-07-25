import React from 'react';
import { ShoppingBag, Calendar, Coffee, Wifi, Heart, ShieldCheck, Star, Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { PageView } from '../types';

interface HeroProps {
  onNavigate: (page: PageView) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-stone-900 via-stone-900 to-stone-800 text-white pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Subtle Background Pattern & Glow */}
      <div className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1920&q=80"
          alt="Coffee shop ambient background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/70 border border-emerald-500/30 text-emerald-300 text-xs font-medium tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Downtown Springfield's Neighborhood Favorite Since 2018</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] font-[#Poppins,sans-serif]">
              Fresh Coffee, Homemade Pastries &amp;{' '}
              <span className="text-amber-400 underline decoration-emerald-500/80 decoration-wavy underline-offset-8">
                Cozy Atmosphere
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Experience handcrafted coffee, freshly baked treats, and healthy meals prepared daily with locally sourced ingredients.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => onNavigate('order-online')}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#2E7D32] hover:bg-[#236328] text-white font-semibold text-base shadow-lg shadow-emerald-950/50 hover:shadow-emerald-900/70 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 group"
              >
                <ShoppingBag className="w-5 h-5 text-amber-300 group-hover:scale-110 transition-transform" />
                <span>Order Online</span>
                <ArrowRight className="w-4 h-4 ml-1 opacity-70 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('reservation')}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 font-semibold text-base shadow-lg shadow-amber-950/40 hover:shadow-amber-900/60 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5"
              >
                <Calendar className="w-5 h-5 text-stone-900" />
                <span>Reserve a Table</span>
              </button>
            </div>

            {/* Value Props Pills */}
            <div className="pt-6 border-t border-stone-800 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs text-stone-300">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800/80 border border-stone-700">
                <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                <span>Free High-Speed Wi-Fi</span>
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800/80 border border-stone-700">
                <Heart className="w-3.5 h-3.5 text-rose-400" />
                <span>Pet-Friendly Patio</span>
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800/80 border border-stone-700">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>100% Locally Sourced</span>
              </span>
            </div>
          </div>

          {/* Right Visual Card Stack */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-stone-700/60 aspect-[4/3] group">
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80"
                  alt="Barista brewing latte at GreenLeaf Cafe"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-stone-900/90 backdrop-blur-md border border-stone-700 text-stone-200 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0">
                      <Coffee className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm">Freshly Brewed Daily</p>
                      <p className="text-stone-400 text-xs">Specialty beans &amp; organic milk</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-amber-400 font-bold text-sm">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> 4.9
                    </span>
                    <p className="text-[10px] text-stone-400">2,500+ Reviews</p>
                  </div>
                </div>
              </div>

              {/* Secondary Floating Card */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-white text-stone-900 p-4 rounded-2xl shadow-xl border border-stone-200 items-center gap-3.5 max-w-xs animate-fadeIn">
                <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-lg shrink-0">
                  🧁
                </div>
                <div>
                  <h4 className="font-bold text-xs text-stone-900">Baked Fresh at 4:00 AM</h4>
                  <p className="text-[11px] text-stone-600">Croissants, Muffins &amp; Sourdough</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
