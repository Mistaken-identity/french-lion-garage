import React, { useState, useEffect, useRef } from 'react';
import { Star, MessageSquare, Plus, CheckCircle2, ThumbsUp, Car, Sparkles, X } from 'lucide-react';
import { ReviewItem } from '../types';

interface ReviewCardProps {
  rev: ReviewItem;
  index: number;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ rev, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (cardRef.current) observer.unobserve(cardRef.current);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
      className={`clay-card p-5 space-y-4 shadow-lg flex flex-col justify-between transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="space-y-3">
        {/* Author & Stars */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-bold text-white text-sm flex items-center gap-1.5">
              {rev.author}
              {rev.verified && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" title="Verified Customer" />
              )}
            </h3>
            <p className="text-[11px] text-neutral-400 flex items-center gap-1 mt-0.5">
              <Car className="w-3 h-3 text-amber-400" />
              {rev.vehicle}
            </p>
          </div>

          <span className="text-[10px] text-neutral-500">{rev.date}</span>
        </div>

        <div className="flex text-amber-400">
          {[...Array(rev.rating)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          ))}
        </div>

        <p className="text-xs text-neutral-300 leading-relaxed italic">
          "{rev.comment}"
        </p>
      </div>

      <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-500">
        <span>Verified Google Review</span>
        <span className="flex items-center gap-1 text-emerald-400">
          <ThumbsUp className="w-3 h-3" />
          Helpful
        </span>
      </div>
    </div>
  );
};

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [totalReviews, setTotalReviews] = useState(29);
  const [averageRating, setAverageRating] = useState(4.6);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New review form state
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [vehicle, setVehicle] = useState('Peugeot 308');
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      setReviews(data.reviews || []);
      setTotalReviews(data.totalReviews || 29);
      setAverageRating(data.rating || 4.6);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment) {
      alert("Please provide your name and review comments.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, rating, vehicle, comment })
      });

      if (res.ok) {
        setIsModalOpen(false);
        setAuthor('');
        setComment('');
        fetchReviews(); // Refresh review feed
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="reviews" className="py-16 bg-neutral-950 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Overall Score */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center mb-12 clay-card p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-2xl font-black text-white">{averageRating}</span>
              <span className="text-xs text-neutral-400 font-medium">/ 5.0</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white">Google Map Reviews</h2>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Based on <span className="text-amber-400 font-bold">{totalReviews} verified reviews</span> for French Lion Garage, Thika Road Roysambu Nairobi.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="clay-btn-primary px-5 py-3 text-xs flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Write a Review
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <ReviewCard key={rev.id} rev={rev} index={idx} />
          ))}
        </div>

      </div>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="clay-card max-w-md w-full p-6 text-white relative shadow-2xl">
            
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-neutral-800 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-black text-white mb-1">Leave a Review</h3>
            <p className="text-xs text-neutral-400 mb-4">Share your feedback about French Lion Garage</p>

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              <div>
                <label className="block text-neutral-400 font-medium mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Samuel Omondi"
                  className="clay-input w-full px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-neutral-400 font-medium mb-1">Vehicle Driven</label>
                <input
                  type="text"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  placeholder="e.g. Peugeot 508 or Toyota Vitz"
                  className="clay-input w-full px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-neutral-400 font-medium mb-1">Rating</label>
                <div className="flex gap-2 text-amber-400 cursor-pointer">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1"
                    >
                      <Star className={`w-6 h-6 ${star <= rating ? 'fill-amber-400' : 'text-neutral-700'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-neutral-400 font-medium mb-1">Your Comments</label>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Describe your service experience..."
                  className="clay-input w-full p-3 text-white"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="clay-btn-primary w-full py-3 text-xs"
              >
                {loading ? "Posting Review..." : "Submit Review"}
              </button>
            </form>

          </div>
        </div>
      )}

    </section>
  );
};
