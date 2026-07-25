import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle, Sparkles, X } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';
import { Review } from '../types';

export const TestimonialsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(TESTIMONIALS);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New review form
  const [authorName, setAuthorName] = useState('');
  const [userRole, setUserRole] = useState('Local Customer');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !comment) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      author: authorName,
      role: userRole,
      date: 'Just now',
      rating,
      comment,
      verified: true,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80`,
    };

    setReviews([newRev, ...reviews]);
    setIsModalOpen(false);
    setAuthorName('');
    setComment('');
  };

  return (
    <section className="py-16 bg-[#FAFAFA]" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-stone-200/80 pb-8">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>4.9 / 5.0 Star Rated (2,500+ Reviews)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-[#Poppins,sans-serif] tracking-tight">
              Customer Testimonials
            </h2>
            <p className="text-stone-600 text-sm">
              See what our community has to say about our specialty coffee, pastries, and cozy ambiance.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-3.5 rounded-2xl bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-xs shadow-lg shadow-emerald-950/30 transition-all flex items-center gap-2 shrink-0"
          >
            <MessageSquarePlus className="w-4 h-4 text-amber-300" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'fill-stone-200 text-stone-200'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-stone-700 text-sm italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-stone-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-stone-900 text-sm">{rev.author}</h4>
                    {rev.verified && (
                      <CheckCircle className="w-3.5 h-3.5 text-[#2E7D32]" />
                    )}
                  </div>
                  <p className="text-[11px] text-stone-400">
                    {rev.role} • {rev.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Write Review Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-5 relative">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div>
                <h3 className="font-bold text-xl text-stone-900">Share Your Experience</h3>
                <p className="text-xs text-stone-500 mt-1">
                  We love hearing feedback from our GreenLeaf guests!
                </p>
              </div>

              <form onSubmit={handleAddReview} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-stone-800 block mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Rivera"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>

                <div>
                  <label className="font-bold text-stone-800 block mb-1">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1.5 focus:outline-none"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-stone-200 text-stone-200'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-bold text-stone-800 block mb-1">Your Review *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Tell us what you enjoyed about our coffee, pastries, or service..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full p-3 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-sm shadow-md transition-all"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
