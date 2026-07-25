import React from 'react';
import {
  Coffee,
  Heart,
  Award,
  Users,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Leaf,
  Wifi,
  Smile,
  Dog,
  ShoppingBag,
  Box
} from 'lucide-react';
import { TEAM_MEMBERS, STATS } from '../data/mockData';

export const AboutSection: React.FC = () => {
  const whyChooseUsList = [
    { name: 'Premium Coffee Beans', desc: 'Sourced from organic, direct-trade farms in Ethiopia & Guatemala', icon: '☕' },
    { name: 'Fresh Ingredients Daily', desc: 'Kitchen prep starts at 4:00 AM every single morning', icon: '🍓' },
    { name: 'Free High-Speed Wi-Fi', desc: 'Fast gigabit network with accessible table power outlets', icon: '📶' },
    { name: 'Outdoor Seating', desc: 'Sunny garden terrace surrounded by natural greenery', icon: '🌿' },
    { name: 'Friendly Staff', desc: 'Warm hospitality and certified barista coffee expertise', icon: '😊' },
    { name: 'Family Friendly', desc: 'Spacious seating, kid-friendly options & high chairs', icon: '👨‍👩‍👧' },
    { name: 'Pet-Friendly Patio', desc: 'Complimentary house pup cups and water bowls for dogs', icon: '🐾' },
    { name: 'Online Ordering', desc: 'Easy contactless pickup & scheduled order pickup', icon: '📱' },
    { name: 'Sustainable Packaging', desc: '100% compostable cups, paper bags & plant-based straws', icon: '♻️' },
  ];

  return (
    <section className="py-16 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-semibold">
              <Leaf className="w-3.5 h-3.5" />
              <span>Our Story • Est. 2018</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-[#Poppins,sans-serif] tracking-tight leading-snug">
              Welcome to GreenLeaf Café &amp; Bakery
            </h2>

            <div className="space-y-4 text-stone-600 text-sm sm:text-base leading-relaxed">
              <p>
                Founded in 2018, GreenLeaf Café &amp; Bakery was created with one simple goal: serve exceptional coffee alongside freshly baked goods in a warm and welcoming environment.
              </p>
              <p>
                Whether you're grabbing your morning espresso, enjoying brunch with friends, or working remotely, GreenLeaf offers a comfortable place to relax and recharge.
              </p>
              <p>
                Our experienced baristas prepare every drink with premium coffee beans, while our in-house bakers create fresh pastries daily using locally sourced ingredients.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold text-stone-800">
              <div className="flex items-center gap-2 bg-stone-50 px-3.5 py-2 rounded-xl border border-stone-200">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                <span>Local Farmer Direct Sourcing</span>
              </div>
              <div className="flex items-center gap-2 bg-stone-50 px-3.5 py-2 rounded-xl border border-stone-200">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                <span>Zero Artificial Preservatives</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
              alt="GreenLeaf cafe interior ambiance"
              className="rounded-3xl object-cover h-64 w-full shadow-md transform hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80"
              alt="Fresh bakery pastries"
              className="rounded-3xl object-cover h-64 w-full shadow-md mt-6 transform hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="bg-[#1b431e] text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {STATS.map((st) => (
              <div key={st.label} className="space-y-1">
                <span className="block text-3xl sm:text-4xl font-extrabold text-amber-400 font-[#Poppins,sans-serif]">
                  {st.value}
                </span>
                <span className="text-xs sm:text-sm text-emerald-100 font-medium">
                  {st.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-[#Poppins,sans-serif]">
              Why Choose GreenLeaf?
            </h3>
            <p className="text-stone-600 text-sm">
              We take pride in every detail — from our coffee bean roasting profile to our pet-friendly patio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyChooseUsList.map((item) => (
              <div
                key={item.name}
                className="bg-[#FAFAFA] p-5 rounded-2xl border border-stone-200/80 hover:border-[#2E7D32]/50 hover:bg-white hover:shadow-md transition-all flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-white text-lg flex items-center justify-center shrink-0 shadow-sm border border-stone-100">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-sm">{item.name}</h4>
                  <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Meet the Team */}
        <div className="space-y-8 border-t border-stone-200 pt-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-semibold">
              <Users className="w-3.5 h-3.5" />
              <span>Passionate Craftsmanship</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-[#Poppins,sans-serif]">
              Meet Our Team
            </h3>
            <p className="text-stone-600 text-sm">
              The dedicated people behind your daily coffee &amp; fresh pastries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-[#FAFAFA] rounded-3xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-all space-y-4"
              >
                <div className="aspect-[4/3] bg-stone-200 overflow-hidden relative">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-3 bg-stone-900/90 backdrop-blur-sm text-amber-300 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                    {member.experience}
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-3">
                  <div>
                    <h4 className="font-bold text-lg text-stone-900">{member.name}</h4>
                    <p className="text-xs font-bold text-[#2E7D32] uppercase tracking-wider">
                      {member.role}
                    </p>
                  </div>

                  <p className="text-stone-600 text-xs leading-relaxed">{member.bio}</p>

                  <div className="p-3 bg-white rounded-xl border border-stone-200 text-[11px] space-y-0.5">
                    <span className="font-bold text-stone-700 block">Favorite Order:</span>
                    <span className="text-stone-600 italic">{member.favoriteItem}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
