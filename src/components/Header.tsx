import React, { useState, useEffect } from 'react';
import {
  Coffee,
  ShoppingBag,
  Calendar,
  Phone,
  MapPin,
  Clock,
  Menu as MenuIcon,
  X,
  Sparkles,
  Gift,
  Award
} from 'lucide-react';
import { PageView } from '../types';
import { getStoreStatus } from '../utils/hours';

interface HeaderProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  cartItemCount: number;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  cartItemCount,
  onOpenCart,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [storeStatus, setStoreStatus] = useState(getStoreStatus());
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setStoreStatus(getStoreStatus());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageView; label: string; highlight?: boolean }[] = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'order-online', label: 'Order Online', highlight: true },
    { id: 'reservation', label: 'Reservation' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'blog', label: 'Blog' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'loyalty', label: 'Rewards' },
    { id: 'faqs', label: 'FAQs' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-200">
      {/* Top Info Bar */}
      <div className="bg-[#1b431e] text-amber-50 text-xs py-2 px-4 shadow-inner">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href="tel:+14155550187"
              className="flex items-center gap-1.5 hover:text-emerald-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+1 (415) 555-0187</span>
            </a>
            <span className="hidden sm:inline text-emerald-800">|</span>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">125 Market Street, Downtown, Springfield, CA</span>
              <span className="md:hidden">Downtown Springfield, CA</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Store Status Indicator */}
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-800/50">
              <span
                className={`w-2 h-2 rounded-full ${
                  storeStatus.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'
                }`}
              />
              <span className="font-medium text-[11px] text-white">{storeStatus.statusText}</span>
              <span className="hidden lg:inline text-[10px] text-emerald-200/80">
                ({storeStatus.nextChangeText})
              </span>
            </div>

            <button
              onClick={() => onNavigate('gift-cards')}
              className="hidden sm:flex items-center gap-1 text-amber-300 hover:text-amber-200 font-medium text-xs transition-colors"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>Gift Cards</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`bg-white border-b border-stone-200 transition-all duration-300 ${
          isScrolled ? 'shadow-md py-2.5' : 'py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
            aria-label="GreenLeaf Cafe & Bakery Home"
          >
            <div className="w-10 h-10 rounded-xl bg-[#2E7D32] flex items-center justify-center text-white shadow-md group-hover:bg-[#1f5923] transition-colors">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-bold text-xl text-stone-900 tracking-tight font-[#Poppins,sans-serif]">
                  GreenLeaf
                </span>
                <span className="text-xs font-semibold text-[#2E7D32] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  Café
                </span>
              </div>
              <p className="text-[11px] text-stone-500 tracking-tight font-medium">
                &amp; Bakery • Est. 2018
              </p>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-50 text-[#2E7D32] font-semibold'
                      : 'text-stone-700 hover:text-[#2E7D32] hover:bg-stone-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-stone-700 hover:text-[#2E7D32] hover:bg-emerald-50 rounded-xl transition-colors focus:outline-none"
              aria-label={`Shopping Cart (${cartItemCount} items)`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#2E7D32] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm animate-bounce">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Quick CTAs */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => onNavigate('order-online')}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#2E7D32] hover:bg-[#236328] text-white shadow-sm transition-all flex items-center gap-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Order Online</span>
              </button>

              <button
                onClick={() => onNavigate('reservation')}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-stone-900 shadow-sm transition-all flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Table</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-[#2E7D32] lg:hidden rounded-lg focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-100 bg-white px-4 pt-3 pb-6 space-y-2 animate-fadeIn shadow-lg">
            <div className="grid grid-cols-2 gap-2 mb-3">
              <button
                onClick={() => {
                  onNavigate('order-online');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Online</span>
              </button>
              <button
                onClick={() => {
                  onNavigate('reservation');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-amber-500 text-stone-900 text-xs font-semibold flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Table</span>
              </button>
            </div>

            <div className="divide-y divide-stone-100">
              <div className="py-2 space-y-1">
                {navItems.map((item) => {
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-emerald-50 text-[#2E7D32] font-semibold'
                          : 'text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <button
                  onClick={() => {
                    onNavigate('gift-cards');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 transition-colors flex items-center gap-2"
                >
                  <Gift className="w-4 h-4 text-amber-600" />
                  <span>Buy Digital Gift Cards</span>
                </button>
              </div>

              <div className="pt-3 text-xs text-stone-500 space-y-1">
                <p className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Mon-Thu 7am-8pm, Fri-Sat 7am-9pm, Sun 8am-7pm</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  <span>125 Market Street, Downtown Springfield</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
