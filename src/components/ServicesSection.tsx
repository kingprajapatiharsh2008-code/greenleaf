import React from 'react';
import { Coffee, Utensils, Gift, Package, Sparkles, Truck, Check, ArrowRight } from 'lucide-react';
import { PageView } from '../types';

interface ServicesSectionProps {
  onNavigate: (page: PageView) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onNavigate }) => {
  const serviceCategories = [
    {
      title: 'Specialty Coffee & Cold Brews',
      desc: 'Double shot espresso, single-origin pour overs, velvety cappuccinos, cold brew & nitro draft taps.',
      items: ['Espresso', 'Cappuccino', 'Latte', 'Americano', 'Flat White', 'Mocha', 'Cold Brew', 'Nitro Coffee'],
      icon: '☕',
      bg: 'bg-amber-50 border-amber-200 text-amber-900',
    },
    {
      title: 'Artisan Bakery & Sweets',
      desc: 'European butter laminated croissants, berry muffins, cinnamon rolls, chocolate brownies, and cheesecakes.',
      items: ['Croissants', 'Muffins', 'Cinnamon Rolls', 'Cookies', 'Brownies', 'Cheesecake', 'Donuts'],
      icon: '🥐',
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    },
    {
      title: 'Fresh Healthy Breakfast',
      desc: 'Sourdough avocado toast, organic egg omelets, fluffy buttermilk pancakes, and Greek yogurt acai bowls.',
      items: ['Avocado Toast', 'Pancakes', 'Omelets', 'Breakfast Sandwiches', 'Yogurt Bowls'],
      icon: '🥑',
      bg: 'bg-stone-50 border-stone-200 text-stone-900',
    },
    {
      title: 'Handcrafted Lunch',
      desc: 'Herb chicken ciabatta sandwiches, lemon Caesar salads, wild mushroom penne, and soup of the day.',
      items: ['Sandwiches', 'Fresh Salads', 'Pasta', 'Soup of the Day', 'Wraps'],
      icon: '🥗',
      bg: 'bg-amber-50 border-amber-200 text-amber-900',
    },
  ];

  const additionalServices = [
    {
      title: 'Corporate Office & Event Catering',
      desc: 'Hot 96oz coffee carafes, fresh pastry boxes, breakfast sandwich platters & salad bowls delivered directly to your office or private event venue.',
      actionText: 'Request Catering Quote',
      icon: <Truck className="w-6 h-6 text-[#2E7D32]" />,
    },
    {
      title: 'Monthly Coffee Bean Subscription',
      desc: 'Receive freshly roasted single-origin whole bean or ground coffee delivered to your doorstep every month with subscriber-exclusive origin tasting notes.',
      actionText: 'Explore Subscriptions',
      icon: <Package className="w-6 h-6 text-amber-600" />,
    },
    {
      title: 'Private Venue Rental & Parties',
      desc: 'Host your birthday party, baby shower, or evening team mixer in our warm oak-wood cafe space or pet-friendly outdoor terrace with full staff support.',
      actionText: 'Book Private Event',
      icon: <Sparkles className="w-6 h-6 text-[#2E7D32]" />,
    },
  ];

  return (
    <section className="py-16 bg-[#FAFAFA]" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Title */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-semibold">
            <Coffee className="w-3.5 h-3.5" />
            <span>What We Offer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-[#Poppins,sans-serif] tracking-tight">
            Our Offerings &amp; Services
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            From daily espresso drinks and artisan pastries to corporate office catering and coffee bean subscriptions, discover everything GreenLeaf has to offer.
          </p>
        </div>

        {/* 4 Core Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {serviceCategories.map((cat) => (
            <div
              key={cat.title}
              className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-sm hover:shadow-md transition-all space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-2xl flex items-center justify-center shrink-0 border border-emerald-100">
                  {cat.icon}
                </div>
                <div>
                  <h3 className="font-bold text-xl text-stone-900">{cat.title}</h3>
                  <p className="text-xs text-stone-500 mt-0.5">{cat.desc}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-xl bg-stone-100 text-stone-800 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Check className="w-3 h-3 text-[#2E7D32]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              <button
                onClick={() => onNavigate('menu')}
                className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-[#2E7D32] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 group"
              >
                <span>View Full {cat.title.split(' ')[0]} Menu</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Additional Catering & Subscription Services */}
        <div className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-12 space-y-8 shadow-md">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-bold text-stone-900 font-[#Poppins,sans-serif]">
              Special Catering &amp; Subscriptions
            </h3>
            <p className="text-stone-600 text-xs sm:text-sm">
              Bring the GreenLeaf experience to your home, office, or private celebration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalServices.map((serv) => (
              <div
                key={serv.title}
                className="bg-[#FAFAFA] rounded-2xl p-6 border border-stone-200 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-stone-200">
                    {serv.icon}
                  </div>
                  <h4 className="font-bold text-base text-stone-900">{serv.title}</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">{serv.desc}</p>
                </div>

                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1"
                >
                  <span>{serv.actionText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
