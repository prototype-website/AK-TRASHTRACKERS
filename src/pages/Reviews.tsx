import React, { useState, useEffect } from 'react';
import { initialReviews } from '../data/mockData';
import { Review } from '../types';
import CTABanner from '../components/CTABanner';
import { Star, MessageSquarePlus, Check } from 'lucide-react';

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({
    customer_name: '',
    location: '',
    service: '',
    rating: 5,
    comment: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length) {
          setReviews(data);
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.customer_name || !newReview.comment) return;

    setLoading(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReview)
      });
      if (res.ok) {
        const created = await res.json();
        setReviews((prev) => [created, ...prev]);
        setSubmitted(true);
      } else {
        // Fallback local update
        const localCreated: Review = {
          id: Date.now(),
          ...newReview,
          created_at: new Date().toISOString().split('T')[0]
        };
        setReviews((prev) => [localCreated, ...prev]);
        setSubmitted(true);
      }
    } catch {
      const localCreated: Review = {
        id: Date.now(),
        ...newReview,
        created_at: new Date().toISOString().split('T')[0]
      };
      setReviews((prev) => [localCreated, ...prev]);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full bg-transparent border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-white transition';

  return (
    <div className="pt-28">
      {/* Header */}
      <section className="bg-black py-16 md:py-24 border-b border-white/10 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-white/45 mb-3 font-mono">
              Customer Feedback
            </p>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl tracking-[0.06em] text-white max-w-3xl leading-[0.95]">
              WHAT HOUSTON SAYS ABOUT US.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/65 max-w-2xl leading-relaxed">
              29 verified reviews. Real homeowners, tenants, and business owners across the Greater Houston area.
            </p>
          </div>

          <div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="cta-fill border border-white px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-white inline-flex items-center gap-2"
            >
              <MessageSquarePlus size={16} />
              <span>{showForm ? 'Close Form' : 'Write a Review'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Review Submission Form Modal / Drawer */}
      {showForm && (
        <section className="bg-[#111] py-12 border-b border-white/10 px-4 sm:px-6">
          <div className="mx-auto max-w-2xl border border-white/20 p-8 bg-black">
            {submitted ? (
              <div className="text-center py-6">
                <Check className="mx-auto text-green-400 mb-3" size={32} />
                <h3 className="font-display text-2xl text-white">THANK YOU FOR YOUR REVIEW!</h3>
                <p className="text-sm text-white/60 mt-2">
                  Your feedback helps Houston neighbors find honest hauling.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="space-y-4">
                <h3 className="font-display text-2xl text-white tracking-wide mb-4">
                  LEAVE YOUR REVIEW
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your name *"
                    className={inputClass}
                    value={newReview.customer_name}
                    onChange={(e) =>
                      setNewReview({ ...newReview, customer_name: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Neighborhood / City (e.g. Katy, TX)"
                    className={inputClass}
                    value={newReview.location}
                    onChange={(e) =>
                      setNewReview({ ...newReview, location: e.target.value })
                    }
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Service (e.g. Garage Cleanout)"
                    className={inputClass}
                    value={newReview.service}
                    onChange={(e) =>
                      setNewReview({ ...newReview, service: e.target.value })
                    }
                  />
                  <div className="flex items-center justify-between border border-white/20 px-4 py-2">
                    <span className="text-xs uppercase tracking-wider text-white/60">Rating:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                        >
                          <Star
                            size={18}
                            className={
                              star <= newReview.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-white/30'
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <textarea
                  required
                  rows={4}
                  placeholder="Share your experience with AK Trash Trackers…"
                  className={inputClass}
                  value={newReview.comment}
                  onChange={(e) =>
                    setNewReview({ ...newReview, comment: e.target.value })
                  }
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="cta-fill-dark w-full bg-white text-black border border-white py-3.5 text-xs uppercase tracking-[0.2em] font-medium"
                >
                  {loading ? 'Submitting…' : 'Submit Review'}
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {/* Reviews Grid */}
      <section className="bg-[#0c0c0c] py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              className="border border-white/10 bg-black p-8 flex flex-col justify-between hover:border-white/30 transition"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={15}
                        className={
                          idx < rev.rating
                            ? 'fill-white text-white'
                            : 'fill-transparent text-white/20'
                        }
                      />
                    ))}
                  </div>
                  {rev.created_at && (
                    <span className="text-[10px] text-white/40 font-mono">
                      {rev.created_at}
                    </span>
                  )}
                </div>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed italic">
                  “{rev.comment}”
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10">
                <div className="font-display text-sm uppercase tracking-[0.16em] text-white">
                  {rev.customer_name}
                </div>
                <div className="text-xs text-white/45 mt-0.5">
                  {rev.location} {rev.service ? `· ${rev.service}` : ''}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
