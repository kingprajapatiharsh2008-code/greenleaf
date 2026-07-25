import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  MessageSquare,
  Send,
  CheckCircle,
  ExternalLink,
  Sparkles,
  MessageCircle
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setIsSubmitted(true);
  };

  const hoursList = [
    { day: 'Monday', hours: '7:00 AM – 8:00 PM' },
    { day: 'Tuesday', hours: '7:00 AM – 8:00 PM' },
    { day: 'Wednesday', hours: '7:00 AM – 8:00 PM' },
    { day: 'Thursday', hours: '7:00 AM – 8:00 PM' },
    { day: 'Friday', hours: '7:00 AM – 9:00 PM' },
    { day: 'Saturday', hours: '8:00 AM – 9:00 PM' },
    { day: 'Sunday', hours: '8:00 AM – 7:00 PM' },
  ];

  return (
    <section className="py-16 bg-[#FAFAFA]" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-semibold">
            <MapPin className="w-3.5 h-3.5" />
            <span>Visit Us in Downtown Springfield</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-[#Poppins,sans-serif] tracking-tight">
            Contact &amp; Location
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            We'd love to see you! Drop by for fresh coffee, send us a message, or order ahead for quick pickup.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Cards & Hours Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Info Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
              <h3 className="font-bold text-lg text-stone-900 font-[#Poppins,sans-serif] border-b border-stone-100 pb-3">
                Get In Touch
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <a
                  href="tel:+14155550187"
                  className="flex items-start gap-3 text-stone-700 hover:text-[#2E7D32] transition-colors p-2 rounded-xl hover:bg-stone-50"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-stone-900">Phone Number</span>
                    <span>+1 (415) 555-0187</span>
                  </div>
                </a>

                <a
                  href="https://wa.me/14155550187"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-stone-700 hover:text-[#2E7D32] transition-colors p-2 rounded-xl hover:bg-stone-50"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-stone-900">WhatsApp Chat</span>
                    <span>+1 (415) 555-0187</span>
                  </div>
                </a>

                <a
                  href="mailto:hello@greenleafcafe.com"
                  className="flex items-start gap-3 text-stone-700 hover:text-[#2E7D32] transition-colors p-2 rounded-xl hover:bg-stone-50"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-stone-900">Email Address</span>
                    <span>hello@greenleafcafe.com</span>
                  </div>
                </a>

                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-stone-700 hover:text-[#2E7D32] transition-colors p-2 rounded-xl hover:bg-stone-50"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold block text-stone-900 flex items-center gap-1">
                      Street Address <ExternalLink className="w-3 h-3 text-stone-400" />
                    </span>
                    <span>125 Market Street, Downtown, Springfield, CA 94105</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Business Hours Table */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-4">
              <h3 className="font-bold text-lg text-stone-900 font-[#Poppins,sans-serif] flex items-center gap-2 border-b border-stone-100 pb-3">
                <Clock className="w-5 h-5 text-[#2E7D32]" />
                <span>Business Hours</span>
              </h3>

              <div className="divide-y divide-stone-100 text-xs">
                {hoursList.map((h) => (
                  <div key={h.day} className="py-2.5 flex justify-between items-center">
                    <span className="font-semibold text-stone-800">{h.day}</span>
                    <span className="text-stone-600 font-mono font-medium">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form & Google Map Embed */}
          <div className="lg:col-span-7 space-y-6">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
              <h3 className="font-bold text-lg text-stone-900 font-[#Poppins,sans-serif] flex items-center gap-2 border-b border-stone-100 pb-3">
                <MessageSquare className="w-5 h-5 text-[#2E7D32]" />
                <span>Send Us a Direct Message</span>
              </h3>

              {isSubmitted ? (
                <div className="bg-emerald-50 rounded-2xl p-8 border border-emerald-200 text-center space-y-3 animate-fadeIn">
                  <CheckCircle className="w-12 h-12 text-[#2E7D32] mx-auto" />
                  <h4 className="font-bold text-stone-900 text-lg">Message Sent Successfully!</h4>
                  <p className="text-xs text-stone-600 max-w-sm mx-auto">
                    Thank you for reaching out, {name}. Our team will respond to your email ({email}) within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-4 py-2 bg-[#2E7D32] text-white text-xs font-bold rounded-xl hover:bg-[#236328] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-stone-800 block mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-stone-800 block mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-stone-800 block mb-1">Inquiry Type</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Catering Request">Catering Request</option>
                      <option value="Private Event Booking">Private Event Booking</option>
                      <option value="Feedback / Suggestion">Feedback / Suggestion</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-stone-800 block mb-1">Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="How can we help you today?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>

            {/* Google Map Viewer */}
            <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm p-2 space-y-2">
              <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-stone-200 relative">
                <iframe
                  title="GreenLeaf Cafe Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086483488219!2d-122.40135!3d37.79155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085806292b37803%3A0xb35a14d59f7c70f!2sMarket%20St%2C%20San%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1625000000000!5m2!1sen!2sus"
                  className="w-full h-full border-0"
                  allowFullScreen={false}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
