import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Plus,
  Coffee,
  Check,
  Sparkles,
  Flame,
  X,
  ChevronRight,
  Info,
  SlidersHorizontal
} from 'lucide-react';
import { MenuItem, MenuCategory, CartItem } from '../types';
import { MENU_ITEMS } from '../data/mockData';

interface MenuSectionProps {
  onAddToCart: (cartItem: Omit<CartItem, 'cartId'>) => void;
  onOpenItemModal?: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [activeItemModal, setActiveItemModal] = useState<MenuItem | null>(null);

  // Customization state inside modal
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedMilk, setSelectedMilk] = useState<string>('');
  const [selectedTemp, setSelectedTemp] = useState<string>('');
  const [selectedSyrup, setSelectedSyrup] = useState<string>('');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [specialNotes, setSpecialNotes] = useState<string>('');

  const categoryTabs: { id: MenuCategory; label: string; icon: string }[] = [
    { id: 'all', label: 'All Items', icon: '✨' },
    { id: 'coffee', label: 'Coffee & Drinks', icon: '☕' },
    { id: 'bakery', label: 'Bakery & Sweets', icon: '🥐' },
    { id: 'breakfast', label: 'Breakfast & Brunch', icon: '🥑' },
    { id: 'lunch', label: 'Fresh Lunch', icon: '🥗' },
  ];

  const tagFilters = ['all', 'Popular', 'Vegan', 'Gluten-Free', 'Organic', 'House Special'];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag =
        selectedTag === 'all' || (item.tags && item.tags.includes(selectedTag as any));

      return matchesCategory && matchesSearch && matchesTag;
    });
  }, [selectedCategory, searchQuery, selectedTag]);

  const openCustomizationModal = (item: MenuItem) => {
    setActiveItemModal(item);
    setQuantity(1);
    setSpecialNotes('');
    setSelectedExtras([]);

    if (item.customizableOptions) {
      setSelectedSize(item.customizableOptions.sizes?.[0]?.name || '');
      setSelectedMilk(item.customizableOptions.milks?.[0]?.name || '');
      setSelectedTemp(item.customizableOptions.temperatures?.[0] || '');
      setSelectedSyrup('');
    } else {
      setSelectedSize('');
      setSelectedMilk('');
      setSelectedTemp('');
      setSelectedSyrup('');
    }
  };

  const calculateUnitPrice = (item: MenuItem): number => {
    let price = item.price;
    if (item.customizableOptions) {
      if (selectedSize) {
        const sizeOpt = item.customizableOptions.sizes?.find((s) => s.name === selectedSize);
        if (sizeOpt) price += sizeOpt.priceExtra;
      }
      if (selectedMilk) {
        const milkOpt = item.customizableOptions.milks?.find((m) => m.name === selectedMilk);
        if (milkOpt) price += milkOpt.priceExtra;
      }
      if (selectedSyrup) {
        const syrupOpt = item.customizableOptions.syrups?.find((s) => s.name === selectedSyrup);
        if (syrupOpt) price += syrupOpt.priceExtra;
      }
      if (selectedExtras.length > 0 && item.customizableOptions.extras) {
        selectedExtras.forEach((extraName) => {
          const ex = item.customizableOptions?.extras?.find((e) => e.name === extraName);
          if (ex) price += ex.priceExtra;
        });
      }
    }
    return Math.max(0, price);
  };

  const handleConfirmAddToCart = () => {
    if (!activeItemModal) return;
    const unitPrice = calculateUnitPrice(activeItemModal);

    onAddToCart({
      item: activeItemModal,
      size: selectedSize || undefined,
      milk: selectedMilk || undefined,
      temperature: selectedTemp || undefined,
      syrup: selectedSyrup || undefined,
      selectedExtras,
      specialNotes,
      quantity,
      unitPrice,
    });

    setActiveItemModal(null);
  };

  return (
    <section className="py-16 bg-[#FAFAFA]" id="menu">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Title */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Handcrafted Daily</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-[#Poppins,sans-serif] tracking-tight">
            Our Menu
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            From single-origin espresso roasts to flaky golden croissants, explore our selection of handcrafted beverages and fresh kitchen favorites.
          </p>
        </div>

        {/* Controls: Search & Tag Filters */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Search Bar */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search coffee, pastry, toast..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#2E7D32] shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filter Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
              {categoryTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    selectedCategory === tab.id
                      ? 'bg-[#2E7D32] text-white shadow-md'
                      : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tags / Dietary Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <span className="text-stone-400 font-medium flex items-center gap-1 text-[11px] shrink-0">
              <SlidersHorizontal className="w-3 h-3" /> Filter:
            </span>
            {tagFilters.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedTag === tag
                    ? 'bg-amber-500 text-stone-950 font-semibold'
                    : 'bg-stone-200/80 text-stone-700 hover:bg-stone-300'
                }`}
              >
                {tag === 'all' ? 'All Dietary' : tag}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center max-w-md mx-auto space-y-3">
            <Coffee className="w-10 h-10 text-stone-300 mx-auto" />
            <h3 className="font-bold text-stone-800 text-lg">No menu items found</h3>
            <p className="text-stone-500 text-sm">
              Try adjusting your search terms or clearing dietary filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedTag('all');
              }}
              className="px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-xl hover:bg-stone-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {item.isFeatured && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-500 text-stone-950 font-extrabold text-[10px] uppercase tracking-wider shadow-sm">
                          Featured
                        </span>
                      )}
                      {item.tags?.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-md bg-stone-900/80 backdrop-blur-sm text-white text-[10px] font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-stone-900/90 text-white font-bold text-sm shadow">
                      ${item.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Body Copy */}
                  <div className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-stone-900 text-base group-hover:text-[#2E7D32] transition-colors">
                        {item.name}
                      </h3>
                      {item.calories && (
                        <span className="text-[11px] text-stone-400 font-medium shrink-0">
                          {item.calories} kcal
                        </span>
                      )}
                    </div>

                    <p className="text-stone-600 text-xs line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-4 pt-0">
                  <button
                    onClick={() => openCustomizationModal(item)}
                    className="w-full py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-[#2E7D32] text-[#2E7D32] hover:text-white border border-emerald-200 hover:border-[#2E7D32] text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>
                      {item.customizableOptions ? 'Customize & Add' : 'Add to Order'}
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Customization Modal */}
        {activeItemModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 p-6 space-y-6 relative">
              <button
                onClick={() => setActiveItemModal(null)}
                className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex gap-4 items-start">
                <img
                  src={activeItemModal.image}
                  alt={activeItemModal.name}
                  className="w-20 h-20 rounded-2xl object-cover shrink-0 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="font-bold text-xl text-stone-900">{activeItemModal.name}</h3>
                  <p className="text-xs text-stone-500 mt-1">{activeItemModal.description}</p>
                  <span className="inline-block mt-2 font-extrabold text-base text-[#2E7D32]">
                    Base Price: ${activeItemModal.price.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Options */}
              {activeItemModal.customizableOptions && (
                <div className="space-y-4 border-t border-b border-stone-100 py-4 text-xs">
                  {/* Size Option */}
                  {activeItemModal.customizableOptions.sizes && (
                    <div className="space-y-1.5">
                      <label className="font-bold text-stone-800 text-xs block">Choose Size:</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {activeItemModal.customizableOptions.sizes.map((s) => (
                          <button
                            key={s.name}
                            type="button"
                            onClick={() => setSelectedSize(s.name)}
                            className={`p-2.5 rounded-xl border text-left font-medium transition-all ${
                              selectedSize === s.name
                                ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32] font-bold'
                                : 'border-stone-200 hover:bg-stone-50 text-stone-700'
                            }`}
                          >
                            <div>{s.name}</div>
                            <div className="text-[10px] text-stone-400">
                              {s.priceExtra === 0
                                ? 'Included'
                                : `${s.priceExtra > 0 ? '+' : ''}$${s.priceExtra.toFixed(2)}`}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Milk Option */}
                  {activeItemModal.customizableOptions.milks && (
                    <div className="space-y-1.5">
                      <label className="font-bold text-stone-800 text-xs block">Milk Choice:</label>
                      <div className="grid grid-cols-2 gap-2">
                        {activeItemModal.customizableOptions.milks.map((m) => (
                          <button
                            key={m.name}
                            type="button"
                            onClick={() => setSelectedMilk(m.name)}
                            className={`p-2 rounded-xl border text-left font-medium transition-all ${
                              selectedMilk === m.name
                                ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32] font-bold'
                                : 'border-stone-200 hover:bg-stone-50 text-stone-700'
                            }`}
                          >
                            <div>{m.name}</div>
                            <div className="text-[10px] text-stone-400">
                              {m.priceExtra === 0 ? 'Free' : `+$${m.priceExtra.toFixed(2)}`}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Temperature */}
                  {activeItemModal.customizableOptions.temperatures && (
                    <div className="space-y-1.5">
                      <label className="font-bold text-stone-800 text-xs block">Temperature:</label>
                      <div className="flex gap-2">
                        {activeItemModal.customizableOptions.temperatures.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSelectedTemp(t)}
                            className={`px-4 py-2 rounded-xl border font-medium text-xs transition-all ${
                              selectedTemp === t
                                ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32] font-bold'
                                : 'border-stone-200 hover:bg-stone-50 text-stone-700'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Flavor Syrups */}
                  {activeItemModal.customizableOptions.syrups && (
                    <div className="space-y-1.5">
                      <label className="font-bold text-stone-800 text-xs block">Add Syrup Flavor (Optional):</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedSyrup('')}
                          className={`p-2 rounded-xl border text-left transition-all ${
                            selectedSyrup === ''
                              ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32] font-bold'
                              : 'border-stone-200 text-stone-600'
                          }`}
                        >
                          No Syrup
                        </button>
                        {activeItemModal.customizableOptions.syrups.map((sy) => (
                          <button
                            key={sy.name}
                            type="button"
                            onClick={() => setSelectedSyrup(sy.name)}
                            className={`p-2 rounded-xl border text-left transition-all ${
                              selectedSyrup === sy.name
                                ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32] font-bold'
                                : 'border-stone-200 text-stone-700'
                            }`}
                          >
                            {sy.name} (+${sy.priceExtra.toFixed(2)})
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Extra Addons */}
                  {activeItemModal.customizableOptions.extras && (
                    <div className="space-y-1.5">
                      <label className="font-bold text-stone-800 text-xs block">Extras &amp; Add-ons:</label>
                      <div className="space-y-1.5">
                        {activeItemModal.customizableOptions.extras.map((ex) => {
                          const isChecked = selectedExtras.includes(ex.name);
                          return (
                            <label
                              key={ex.name}
                              className="flex items-center justify-between p-2 rounded-xl border border-stone-200 hover:bg-stone-50 cursor-pointer"
                            >
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setSelectedExtras([...selectedExtras, ex.name]);
                                    } else {
                                      setSelectedExtras(selectedExtras.filter((x) => x !== ex.name));
                                    }
                                  }}
                                  className="rounded text-[#2E7D32] focus:ring-[#2E7D32]"
                                />
                                <span className="font-medium text-stone-800">{ex.name}</span>
                              </div>
                              <span className="text-stone-500 font-semibold">+${ex.priceExtra.toFixed(2)}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Special Instructions & Quantity */}
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-stone-800 block mb-1">Special Instructions:</label>
                  <input
                    type="text"
                    placeholder="e.g. Extra hot, light ice, allergy notes..."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="font-bold text-stone-800">Quantity:</span>
                  <div className="flex items-center gap-3 bg-stone-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg bg-white shadow-sm font-bold text-stone-700 hover:bg-stone-200 flex items-center justify-center text-sm"
                    >
                      -
                    </button>
                    <span className="font-bold text-stone-900 w-4 text-center">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-white shadow-sm font-bold text-stone-700 hover:bg-stone-200 flex items-center justify-center text-sm"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                onClick={handleConfirmAddToCart}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-sm shadow-lg shadow-emerald-950/30 transition-all flex items-center justify-between"
              >
                <span>Add {quantity} to Order</span>
                <span className="text-amber-300 font-extrabold text-base">
                  ${(calculateUnitPrice(activeItemModal) * quantity).toFixed(2)}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
