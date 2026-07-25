import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 relative space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'privacy' ? (
          <div className="space-y-4 text-xs sm:text-sm text-stone-700">
            <div className="flex items-center gap-2 text-[#2E7D32]">
              <ShieldCheck className="w-6 h-6" />
              <h3 className="font-bold text-xl text-stone-900 font-[#Poppins,sans-serif]">
                Privacy Policy
              </h3>
            </div>
            <p className="text-stone-500 text-xs">Last updated: January 2026</p>

            <div className="space-y-3 leading-relaxed">
              <h4 className="font-bold text-stone-900">1. Information We Collect</h4>
              <p>
                GreenLeaf Café &amp; Bakery collects information you provide directly when placing online orders, reserving tables, or signing up for our rewards program (such as name, phone number, email address, and fulfillment preferences).
              </p>

              <h4 className="font-bold text-stone-900">2. How We Use Your Data</h4>
              <p>
                Your data is exclusively used to fulfill your food &amp; beverage orders, confirm table reservations, send SMS order tracking updates, and manage loyalty points. We never sell your personal information to third parties.
              </p>

              <h4 className="font-bold text-stone-900">3. Cookies &amp; Local Storage</h4>
              <p>
                We use standard local storage to save your active shopping cart items and rewards calculator settings across visits.
              </p>

              <h4 className="font-bold text-stone-900">4. Contact Us</h4>
              <p>
                If you have questions regarding your personal privacy, please reach out to us at{' '}
                <span className="font-bold">hello@greenleafcafe.com</span> or +1 (415) 555-0187.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-xs sm:text-sm text-stone-700">
            <div className="flex items-center gap-2 text-[#2E7D32]">
              <FileText className="w-6 h-6" />
              <h3 className="font-bold text-xl text-stone-900 font-[#Poppins,sans-serif]">
                Terms &amp; Conditions
              </h3>
            </div>
            <p className="text-stone-500 text-xs">Last updated: January 2026</p>

            <div className="space-y-3 leading-relaxed">
              <h4 className="font-bold text-stone-900">1. Online Ordering &amp; Pickup</h4>
              <p>
                All online orders placed through GreenLeaf Café &amp; Bakery are processed immediately upon receipt. Estimated pickup times are provided as guidelines and may vary slightly during peak rush hours.
              </p>

              <h4 className="font-bold text-stone-900">2. Table Reservations</h4>
              <p>
                Table reservations are held for 15 minutes past the scheduled arrival time. If you are running late, please notify us via phone or WhatsApp at +1 (415) 555-0187.
              </p>

              <h4 className="font-bold text-stone-900">3. Gift Cards &amp; Loyalty Points</h4>
              <p>
                GreenLeaf Digital Gift Cards do not expire and carry no maintenance fees. Loyalty points are non-transferable and can be redeemed for eligible menu items in store.
              </p>

              <h4 className="font-bold text-stone-900">4. Direct Inquiries</h4>
              <p>
                For catering requests, private venue rentals, or order cancellations, please contact GreenLeaf staff at 125 Market Street, Downtown Springfield.
              </p>
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-stone-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-xs rounded-xl transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
