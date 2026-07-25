import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Users,
  Utensils,
  Sparkles,
  CheckCircle,
  MapPin,
  Heart,
  Info,
  Download,
  Share2
} from 'lucide-react';
import { ReservationDetails } from '../types';

interface ReservationSectionProps {
  onReservationComplete?: (details: ReservationDetails) => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  onReservationComplete,
}) => {
  const [partySize, setPartySize] = useState<number>(2);
  const [date, setDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [timeSlot, setTimeSlot] = useState<string>('10:30 AM');
  const [seatingArea, setSeatingArea] = useState<'indoor' | 'patio' | 'window' | 'lounge'>(
    'indoor'
  );
  const [occasion, setOccasion] = useState<string>('Casual Dining');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  const [confirmedReservation, setConfirmedReservation] = useState<ReservationDetails | null>(
    null
  );

  const availableTimeSlots = [
    '07:30 AM',
    '08:30 AM',
    '09:30 AM',
    '10:30 AM',
    '11:30 AM',
    '12:30 PM',
    '01:30 PM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM',
    '07:00 PM',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert('Please fill out all contact fields.');
      return;
    }

    const reservation: ReservationDetails = {
      id: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      email,
      phone,
      partySize,
      date,
      timeSlot,
      seatingArea,
      occasion,
      specialRequests,
      createdAt: new Date().toISOString(),
    };

    setConfirmedReservation(reservation);
    if (onReservationComplete) {
      onReservationComplete(reservation);
    }
  };

  return (
    <section className="py-16 bg-[#FAFAFA]" id="reservation">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Cozy &amp; Welcoming Space</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-[#Poppins,sans-serif] tracking-tight">
            Reserve a Table
          </h2>
          <p className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Whether you're hosting a morning breakfast catch-up, a remote work session, or a relaxed weekend brunch, we'll have a cozy spot ready for you.
          </p>
        </div>

        {/* Confirmation Pass Screen */}
        {confirmedReservation ? (
          <div className="bg-white rounded-3xl border border-emerald-200 shadow-2xl p-6 sm:p-10 space-y-8 animate-fadeIn relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-3 bg-[#2E7D32]" />

            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-[#2E7D32] flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 font-[#Poppins,sans-serif]">
                Table Reservation Confirmed!
              </h3>
              <p className="text-xs text-stone-500 max-w-md mx-auto">
                A confirmation voucher and calendar invitation have been sent to{' '}
                <span className="font-bold text-stone-800">{confirmedReservation.email}</span>.
              </p>
            </div>

            {/* Voucher Card */}
            <div className="bg-stone-900 text-white rounded-2xl p-6 space-y-6 relative shadow-lg">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest block">
                    GreenLeaf Café Reservation Pass
                  </span>
                  <p className="text-xl font-bold font-mono text-amber-300">
                    #{confirmedReservation.id}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-stone-400 block">Guest Name</span>
                  <p className="font-bold text-sm text-white">{confirmedReservation.name}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-stone-400 block">Date</span>
                  <p className="font-bold text-sm text-emerald-300">{confirmedReservation.date}</p>
                </div>
                <div>
                  <span className="text-stone-400 block">Time</span>
                  <p className="font-bold text-sm text-amber-300">{confirmedReservation.timeSlot}</p>
                </div>
                <div>
                  <span className="text-stone-400 block">Party Size</span>
                  <p className="font-bold text-sm text-white">{confirmedReservation.partySize} Guests</p>
                </div>
                <div>
                  <span className="text-stone-400 block">Seating Area</span>
                  <p className="font-bold text-sm text-white uppercase">{confirmedReservation.seatingArea}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 flex items-center justify-between text-[11px] text-stone-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  125 Market Street, Downtown Springfield
                </span>
                <span className="text-stone-400">Please arrive 5 mins before time</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => window.print()}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-stone-900 text-white font-bold text-xs hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Print / Save Pass</span>
              </button>

              <button
                onClick={() => setConfirmedReservation(null)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-stone-100 text-stone-700 font-bold text-xs hover:bg-stone-200 transition-colors"
              >
                Book Another Table
              </button>
            </div>
          </div>
        ) : (
          /* Form Screen */
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl border border-stone-200 shadow-xl p-6 sm:p-10 space-y-8"
          >
            {/* Step 1: Booking Details */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2 border-b border-stone-100 pb-3">
                <Utensils className="w-5 h-5 text-[#2E7D32]" />
                <span>1. Select Guests, Date &amp; Time</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                {/* Guests */}
                <div className="space-y-1.5">
                  <label className="font-bold text-stone-800 block">Party Size</label>
                  <div className="relative">
                    <Users className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(Number(e.target.value))}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 font-medium focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-1.5">
                  <label className="font-bold text-stone-800 block">Reservation Date</label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 font-medium focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>
                </div>

                {/* Time */}
                <div className="space-y-1.5">
                  <label className="font-bold text-stone-800 block">Time Slot</label>
                  <div className="relative">
                    <Clock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 font-medium focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                    >
                      {availableTimeSlots.map((ts) => (
                        <option key={ts} value={ts}>
                          {ts}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Seating Area */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2 border-b border-stone-100 pb-3">
                <Sparkles className="w-5 h-5 text-[#2E7D32]" />
                <span>2. Choose Seating Area &amp; Atmosphere</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  {
                    id: 'indoor',
                    label: 'Indoor Dining',
                    desc: 'Warm oak tables & ambiance',
                    icon: '☕',
                  },
                  {
                    id: 'patio',
                    label: 'Outdoor Patio',
                    desc: 'Pet-friendly garden terrace',
                    icon: '🌿',
                  },
                  {
                    id: 'window',
                    label: 'Window Counter',
                    desc: 'Great light for work & coffee',
                    icon: '🪟',
                  },
                  {
                    id: 'lounge',
                    label: 'Cozy Lounge',
                    desc: 'Soft leather sofa seating',
                    icon: '🛋️',
                  },
                ].map((area) => (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSeatingArea(area.id as any)}
                    className={`p-3.5 rounded-2xl border text-left space-y-1 transition-all ${
                      seatingArea === area.id
                        ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32] font-bold shadow-sm'
                        : 'border-stone-200 hover:bg-stone-50 text-stone-700'
                    }`}
                  >
                    <div className="text-lg">{area.icon}</div>
                    <div className="font-bold text-stone-900">{area.label}</div>
                    <div className="text-[10px] text-stone-500">{area.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Contact Details */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2 border-b border-stone-100 pb-3">
                <Users className="w-5 h-5 text-[#2E7D32]" />
                <span>3. Contact Information</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="font-bold text-stone-800 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Michael Smith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>

                <div>
                  <label className="font-bold text-stone-800 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="michael@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>

                <div>
                  <label className="font-bold text-stone-800 block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (415) 555-0187"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>
              </div>

              <div className="text-xs space-y-1">
                <label className="font-bold text-stone-800 block">
                  Special Requests / Dietary Notes (Optional):
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. High chair needed, celebrating a birthday, prefer quiet corner..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full p-3 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                />
              </div>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-base shadow-xl shadow-emerald-950/30 transition-all"
            >
              Confirm Reservation Table ({partySize} Guests)
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
