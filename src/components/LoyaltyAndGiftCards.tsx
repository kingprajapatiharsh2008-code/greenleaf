import React, { useState } from 'react';
import { Gift, Award, Sparkles, Check, Coffee, Heart, Send, Printer, Copy, CheckCircle } from 'lucide-react';
import { GiftCardData } from '../types';

export const LoyaltyAndGiftCards: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'loyalty' | 'giftcards'>('loyalty');

  // Rewards Calculator
  const [dollarsSpent, setDollarsSpent] = useState<number>(50);

  // Gift Card Form State
  const [giftAmount, setGiftAmount] = useState<number>(25);
  const [customAmountInput, setCustomAmountInput] = useState<string>('');
  const [cardTheme, setCardTheme] = useState<'classic' | 'birthday' | 'thankyou' | 'seasonal'>('classic');
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('Enjoy a fresh cup of specialty coffee and pastries on me!');

  const [generatedGiftCard, setGeneratedGiftCard] = useState<GiftCardData | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const calculatedPoints = dollarsSpent * 10;

  const handlePurchaseGiftCard = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = customAmountInput ? parseFloat(customAmountInput) : giftAmount;
    if (!finalAmount || finalAmount < 5) {
      alert('Please select or enter a valid gift card amount ($5 minimum).');
      return;
    }

    const card: GiftCardData = {
      code: `GLGIFT-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`,
      amount: finalAmount,
      recipientName: recipientName || 'Valued Friend',
      recipientEmail,
      senderName: senderName || 'A Thoughtful Friend',
      senderEmail,
      message,
      theme: cardTheme,
      createdAt: new Date().toLocaleDateString(),
    };

    setGeneratedGiftCard(card);
  };

  const copyCardCode = () => {
    if (generatedGiftCard) {
      navigator.clipboard.writeText(generatedGiftCard.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 3000);
    }
  };

  const themeStyles = {
    classic: 'bg-gradient-to-br from-[#1b431e] via-[#2E7D32] to-[#123014] text-white',
    birthday: 'bg-gradient-to-br from-amber-500 via-amber-600 to-amber-800 text-stone-950',
    thankyou: 'bg-gradient-to-br from-emerald-800 via-teal-700 to-stone-900 text-white',
    seasonal: 'bg-gradient-to-br from-stone-900 via-stone-800 to-[#1b431e] text-amber-300',
  };

  return (
    <section className="py-16 bg-white" id="rewards">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Toggle Tabs */}
        <div className="flex justify-center">
          <div className="bg-stone-100 p-1.5 rounded-2xl flex gap-1 border border-stone-200">
            <button
              onClick={() => setActiveTab('loyalty')}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 ${
                activeTab === 'loyalty'
                  ? 'bg-[#2E7D32] text-white shadow-md'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>GreenLeaf Rewards</span>
            </button>
            <button
              onClick={() => setActiveTab('giftcards')}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 ${
                activeTab === 'giftcards'
                  ? 'bg-[#2E7D32] text-white shadow-md'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              <Gift className="w-4 h-4 text-amber-300" />
              <span>Digital Gift Cards</span>
            </button>
          </div>
        </div>

        {/* LOYALTY PROGRAM TAB */}
        {activeTab === 'loyalty' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Earn 10 Points for Every $1 Spent</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-[#Poppins,sans-serif]">
                GreenLeaf Loyalty Rewards
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                Join our free rewards club! Collect points with every coffee or bakery purchase and redeem them for free drinks, freshly baked pastries, and birthday surprises.
              </p>
            </div>

            {/* Points Calculator Tool */}
            <div className="bg-[#FAFAFA] rounded-3xl border border-stone-200 p-6 sm:p-10 max-w-2xl mx-auto shadow-md space-y-6">
              <h3 className="font-bold text-lg text-stone-900 text-center flex items-center justify-center gap-2">
                <Award className="w-5 h-5 text-[#2E7D32]" />
                <span>Interactive Rewards Calculator</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between font-bold text-stone-800 text-sm">
                  <span>Estimated Monthly Spend:</span>
                  <span className="text-[#2E7D32]">${dollarsSpent} / month</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={250}
                  step={5}
                  value={dollarsSpent}
                  onChange={(e) => setDollarsSpent(Number(e.target.value))}
                  className="w-full accent-[#2E7D32] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-stone-400">
                  <span>$10</span>
                  <span>$100</span>
                  <span>$250</span>
                </div>
              </div>

              <div className="p-5 bg-[#1b431e] text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div>
                  <span className="text-xs text-emerald-200 block">You Will Earn</span>
                  <span className="text-3xl font-extrabold text-amber-400 font-[#Poppins,sans-serif]">
                    {calculatedPoints} Points
                  </span>
                  <p className="text-[11px] text-stone-300">Equivalent to {Math.floor(calculatedPoints / 300)} Free Signature Drinks / year!</p>
                </div>

                <div className="bg-emerald-900/80 border border-emerald-700/60 p-3 rounded-xl text-xs">
                  <span className="font-bold text-amber-300 block">Unlocked Perk Level:</span>
                  <span className="font-extrabold text-white">
                    {calculatedPoints < 500
                      ? 'Bean Sprout Tier 🌱'
                      : calculatedPoints < 1500
                      ? 'Golden Roaster Tier ☕'
                      : 'Leaf Master Tier 👑'}
                  </span>
                </div>
              </div>
            </div>

            {/* Perk Tiers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  tier: 'Bean Sprout',
                  points: '0 – 499 Points',
                  perks: ['Free Extra Espresso Shot', 'Free Flavor Syrup Add-on', 'Birthday Cupcake'],
                  icon: '🌱',
                  color: 'border-emerald-200 bg-emerald-50/50',
                },
                {
                  tier: 'Golden Roaster',
                  points: '500 – 1,499 Points',
                  perks: ['Free Drink of Choice Every 300 Pts', 'Free Butter Croissant / Muffin', 'Double Points on Tuesdays'],
                  icon: '☕',
                  color: 'border-amber-200 bg-amber-50/50',
                },
                {
                  tier: 'Leaf Master',
                  points: '1,500+ Points',
                  perks: ['Free Breakfast / Lunch Item', '15% Off All Orders Always', 'VIP Cupping Event Invites'],
                  icon: '👑',
                  color: 'border-stone-800 bg-stone-900 text-white',
                },
              ].map((t) => (
                <div
                  key={t.tier}
                  className={`p-6 rounded-3xl border shadow-sm space-y-4 ${t.color}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-3xl">{t.icon}</span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/80 text-stone-900 border">
                      {t.points}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg font-[#Poppins,sans-serif]">{t.tier}</h4>
                  </div>
                  <ul className="space-y-2 text-xs">
                    {t.perks.map((p) => (
                      <li key={p} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DIGITAL GIFT CARDS TAB */}
        {activeTab === 'giftcards' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="text-center space-y-3 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
                <Gift className="w-3.5 h-3.5 text-amber-600" />
                <span>Instant E-Delivery</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-[#Poppins,sans-serif]">
                Digital Gift Cards
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                Send freshly brewed happiness! Treat family, friends, or coworkers to a custom GreenLeaf digital voucher.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Form */}
              <form
                onSubmit={handlePurchaseGiftCard}
                className="lg:col-span-7 bg-[#FAFAFA] rounded-3xl border border-stone-200 p-6 sm:p-8 space-y-6 shadow-sm"
              >
                {/* Amount Selector */}
                <div className="space-y-2">
                  <label className="font-bold text-stone-800 text-xs block">Select Amount:</label>
                  <div className="grid grid-cols-4 gap-2 text-xs">
                    {[15, 25, 50, 100].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setGiftAmount(amt);
                          setCustomAmountInput('');
                        }}
                        className={`py-3 rounded-xl font-extrabold transition-all text-center ${
                          giftAmount === amt && !customAmountInput
                            ? 'bg-[#2E7D32] text-white shadow-md'
                            : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Theme Selector */}
                <div className="space-y-2">
                  <label className="font-bold text-stone-800 text-xs block">Card Theme Style:</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    {[
                      { id: 'classic', name: 'Classic Green' },
                      { id: 'birthday', name: 'Birthday Amber' },
                      { id: 'thankyou', name: 'Thank You Teal' },
                      { id: 'seasonal', name: 'Cozy Dark' },
                    ].map((th) => (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => setCardTheme(th.id as any)}
                        className={`p-2.5 rounded-xl border text-center font-bold text-xs transition-all ${
                          cardTheme === th.id
                            ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32]'
                            : 'border-stone-200 bg-white text-stone-700'
                        }`}
                      >
                        {th.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recipient details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-bold text-stone-800 block mb-1">Recipient Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Olivia"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-stone-800 block mb-1">Recipient Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="olivia@example.com"
                      value={recipientEmail}
                      onChange={(e) => setRecipientEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-900 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Personal Message */}
                <div className="text-xs space-y-1">
                  <label className="font-bold text-stone-800 block">Personal Message:</label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3 rounded-xl border border-stone-200 bg-white text-stone-900 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-sm shadow-lg shadow-emerald-950/30 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>Generate Digital Gift Card (${customAmountInput || giftAmount})</span>
                </button>
              </form>

              {/* Live Preview Card */}
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
                  Live Card Preview
                </span>

                <div
                  className={`rounded-3xl p-6 shadow-2xl relative min-h-[220px] flex flex-col justify-between space-y-6 ${themeStyles[cardTheme]}`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-xl tracking-tight font-[#Poppins,sans-serif]">
                        GreenLeaf Café
                      </h4>
                      <p className="text-[10px] opacity-80 uppercase tracking-widest font-semibold">
                        Digital Gift Card
                      </p>
                    </div>
                    <span className="text-3xl font-extrabold font-[#Poppins,sans-serif]">
                      ${customAmountInput || giftAmount}
                    </span>
                  </div>

                  <p className="text-xs italic opacity-90 line-clamp-2">
                    "{message || 'Enjoy coffee and pastries on me!'}"
                  </p>

                  <div className="flex justify-between items-end border-t border-white/20 pt-3 text-[11px]">
                    <div>
                      <span className="opacity-70 block text-[9px] uppercase">To:</span>
                      <span className="font-bold">{recipientName || 'Recipient Name'}</span>
                    </div>
                    <div className="text-right">
                      <span className="opacity-70 block text-[9px] uppercase">Redeem Code:</span>
                      <span className="font-mono font-bold tracking-wider">
                        {generatedGiftCard ? generatedGiftCard.code : 'GLGIFT-XXXX-XXXX'}
                      </span>
                    </div>
                  </div>
                </div>

                {generatedGiftCard && (
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs space-y-3 animate-fadeIn">
                    <div className="flex items-center gap-2 text-[#2E7D32] font-bold">
                      <CheckCircle className="w-4 h-4" />
                      <span>Gift Card Created Successfully!</span>
                    </div>

                    <p className="text-stone-600">
                      Code: <span className="font-mono font-bold text-stone-900">{generatedGiftCard.code}</span>
                    </p>

                    <div className="flex gap-2">
                      <button
                        onClick={copyCardCode}
                        className="flex-1 py-2 px-3 bg-stone-900 text-white rounded-xl font-bold flex items-center justify-center gap-1"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                      </button>
                      <button
                        onClick={() => window.print()}
                        className="py-2 px-3 bg-white text-stone-800 border border-stone-200 rounded-xl font-bold flex items-center justify-center"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
