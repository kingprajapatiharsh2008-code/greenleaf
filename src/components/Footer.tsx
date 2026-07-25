import React, { useState } from 'react';
import {
  Coffee,
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Globe,
  Heart,
  ShieldAlert,
  FileText
} from 'lucide-react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#2E7D32] flex items-center justify-center text-amber-300 shadow-lg">
                <Coffee className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-white font-[#Poppins,sans-serif] tracking-tight group-hover:text-amber-300 transition-colors">
                  GreenLeaf
                </span>
                <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest -mt-1">
                  Café &amp; Bakery
                </span>
              </div>
            </div>

            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Freshly brewed specialty coffee, artisan bakery items, homemade desserts, and healthy breakfast options in Downtown Springfield since 2018.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center hover:bg-[#2E7D32] hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center hover:bg-[#2E7D32] hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center hover:bg-[#2E7D32] hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider font-[#Poppins,sans-serif]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Home', page: 'home' },
                { name: 'About Us', page: 'about' },
                { name: 'Menu', page: 'menu' },
                { name: 'Order Online', page: 'order-online' },
                { name: 'Reserve Table', page: 'reservation' },
                { name: 'Photo Gallery', page: 'gallery' },
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => onNavigate(link.page as PageView)}
                    className="hover:text-amber-300 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider font-[#Poppins,sans-serif]">
              Offerings
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { name: 'Services & Catering', page: 'services' },
                { name: 'Rewards & Gift Cards', page: 'rewards' },
                { name: 'Blog & Journal', page: 'blog' },
                { name: 'FAQs', page: 'faqs' },
                { name: 'Contact & Map', page: 'contact' },
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => onNavigate(link.page as PageView)}
                    className="hover:text-amber-300 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours & Location */}
          <div className="lg:col-span-4 space-y-3 text-xs">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider font-[#Poppins,sans-serif]">
              Location &amp; Hours
            </h4>
            <p className="flex items-start gap-2 text-stone-400">
              <MapPin className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
              <span>125 Market Street, Downtown, Springfield, CA 94105</span>
            </p>
            <p className="flex items-center gap-2 text-stone-400">
              <Phone className="w-4 h-4 text-[#2E7D32] shrink-0" />
              <span>+1 (415) 555-0187</span>
            </p>

            <div className="p-3.5 bg-stone-900 rounded-2xl border border-stone-800 space-y-1.5 mt-2">
              <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>Store Hours:</span>
              </div>
              <div className="text-[11px] text-stone-400 space-y-0.5">
                <div className="flex justify-between">
                  <span>Mon – Thu:</span>
                  <span>7:00 AM – 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Fri – Sat:</span>
                  <span>7:00 AM – 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sun:</span>
                  <span>8:00 AM – 7:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & legal */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} GreenLeaf Café &amp; Bakery. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <button
              onClick={onOpenPrivacy}
              className="hover:text-stone-300 transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={onOpenTerms}
              className="hover:text-stone-300 transition-colors underline-offset-4 hover:underline"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
