import React, { useState } from 'react';
import { PageView, CartItem, ReservationDetails } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ReservationSection } from './components/ReservationSection';
import { OnlineOrder } from './components/OnlineOrder';
import { LoyaltyAndGiftCards } from './components/LoyaltyAndGiftCards';
import { BlogSection } from './components/BlogSection';
import { FaqSection } from './components/FaqSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { CartDrawer } from './components/CartDrawer';
import { AiBaristaChat } from './components/AiBaristaChat';
import { Footer } from './components/Footer';
import { LegalModals } from './components/LegalModals';
import { Toast } from './components/Toast';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Active Placed Order Tracker
  const [activeOrder, setActiveOrder] = useState<{
    orderId: string;
    items: CartItem[];
    total: number;
    fulfillmentType: 'pickup' | 'delivery';
    estimatedMinutes: number;
    customerName: string;
  } | null>(null);

  // Legal Modal
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleAddToCart = (newItem: Omit<CartItem, 'cartId'>) => {
    const cartId = `${newItem.item.id}-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    const fullCartItem: CartItem = { ...newItem, cartId };

    setCart((prev) => [...prev, fullCartItem]);
    showToast(`Added ${newItem.item.name} to cart!`);
  };

  const handleUpdateCartQuantity = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartId === cartId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (cartId: string) => {
    setCart((prev) => prev.filter((it) => it.cartId !== cartId));
    showToast('Item removed from cart.');
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleOrderSuccess = (orderData: {
    orderId: string;
    items: CartItem[];
    total: number;
    fulfillmentType: 'pickup' | 'delivery';
    estimatedMinutes: number;
    customerName: string;
  }) => {
    setActiveOrder(orderData);
    setCurrentPage('order-online');
    showToast(`Order #${orderData.orderId} submitted! We're preparing it now.`);
  };

  const totalCartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-stone-900 font-['Open_Sans',sans-serif] selection:bg-[#2E7D32] selection:text-white flex flex-col">
      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Main Header */}
      <Header
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Page Routing / Dynamic View Render */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <div className="space-y-12">
            <Hero onNavigate={setCurrentPage} />
            <MenuSection onAddToCart={handleAddToCart} />
            <AboutSection />
            <ServicesSection onNavigate={setCurrentPage} />
            <TestimonialsSection />
            <ReservationSection />
            <ContactSection />
          </div>
        )}

        {currentPage === 'menu' && (
          <div className="pt-8 pb-16">
            <MenuSection onAddToCart={handleAddToCart} />
          </div>
        )}

        {currentPage === 'order-online' && (
          <OnlineOrder
            onAddToCart={handleAddToCart}
            activeOrder={activeOrder}
            onClearActiveOrder={() => setActiveOrder(null)}
            onNavigate={setCurrentPage}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}

        {currentPage === 'about' && (
          <div className="py-8">
            <AboutSection />
          </div>
        )}

        {currentPage === 'services' && (
          <div className="py-8">
            <ServicesSection onNavigate={setCurrentPage} />
          </div>
        )}

        {currentPage === 'reservation' && (
          <div className="py-8">
            <ReservationSection />
          </div>
        )}

        {currentPage === 'gallery' && (
          <div className="py-8">
            <GallerySection />
          </div>
        )}

        {currentPage === 'rewards' && (
          <div className="py-8">
            <LoyaltyAndGiftCards />
          </div>
        )}

        {currentPage === 'blog' && (
          <div className="py-8">
            <BlogSection />
          </div>
        )}

        {currentPage === 'faqs' && (
          <div className="py-8">
            <FaqSection />
          </div>
        )}

        {currentPage === 'contact' && (
          <div className="py-8">
            <ContactSection />
          </div>
        )}
      </main>

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onPlaceOrderSuccess={handleOrderSuccess}
      />

      {/* Virtual AI Barista Widget */}
      <AiBaristaChat />

      {/* Footer */}
      <Footer
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPrivacy={() => setLegalModalType('privacy')}
        onOpenTerms={() => setLegalModalType('terms')}
      />

      {/* Privacy & Terms Modals */}
      <LegalModals
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}

export default App;
