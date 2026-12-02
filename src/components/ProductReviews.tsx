"use client";

import React, { useEffect, useState } from "react";
import { Star, Camera, X, Loader2, ShieldCheck, MessageSquarePlus } from "lucide-react";
import { useAuth } from "./AuthContext";
import AuthModal from "./AuthModal";
import type { StoreReview } from "@/lib/store";

interface ProductReviewsProps {
  productSlug: string;
  productName: string;
}

export default function ProductReviews({ productSlug, productName }: ProductReviewsProps) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<StoreReview[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [loading, setLoading] = useState(true);

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/reviews?slug=${encodeURIComponent(productSlug)}`)
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        if (data.ok) {
          setReviews(Array.isArray(data.reviews) ? data.reviews : []);
          setTotalCount(Number(data.totalCount) || 0);
          setAverageRating(Number(data.averageRating) || 0);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [productSlug]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remaining = 4 - images.length;
    if (remaining <= 0) {
      setError("You can attach up to 4 photos per review.");
      return;
    }

    setError(null);
    setUploading(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of files.slice(0, remaining)) {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/reviews/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok || !data.ok || !data.url) {
          throw new Error(data.error || "Failed uploading photo.");
        }
        uploadedUrls.push(data.url);
      }
      setImages((prev) => [...prev, ...uploadedUrls].slice(0, 4));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not upload image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: productSlug,
          rating,
          title,
          comment,
          images,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit review.");
        setSubmitting(false);
        return;
      }

      setReviews(Array.isArray(data.reviews) ? data.reviews : []);
      setTotalCount(Number(data.totalCount) || 0);
      setAverageRating(Number(data.averageRating) || 0);
      setTitle("");
      setComment("");
      setImages([]);
      setSuccessMsg("Thank you! Your review has been published.");
    } catch {
      setError("Network error while submitting review.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="w-full py-12 sm:py-16 bg-[#FFF8EE] border-t border-[#522C28]/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[#D73B3A]/10 text-[#D73B3A] text-[11px] font-black uppercase tracking-widest mb-2">
              REAL SNACKER FEEDBACK
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-black uppercase text-[#25100E]">
              Customer Reviews
            </h3>
            <p className="text-xs sm:text-sm text-[#522C28]/75 font-medium mt-1">
              Share your honest review and photos of {productName}.
            </p>
          </div>

          {totalCount > 0 && (
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-[#522C28]/15 shadow-xs self-start">
              <div className="flex items-center gap-0.5 text-amber-500">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className={`w-4 h-4 ${
                      n <= Math.round(averageRating)
                        ? "fill-amber-400 text-amber-500"
                        : "text-[#522C28]/20"
                    }`}
                  />
                ))}
              </div>
              <span className="font-black text-sm text-[#25100E]">{averageRating} / 5</span>
              <span className="text-xs font-bold text-[#522C28]/65">
                ({totalCount} {totalCount === 1 ? "review" : "reviews"})
              </span>
            </div>
          )}
        </div>

        {/* Write a Review Card */}
        <div className="rounded-3xl bg-white border-2 border-[#522C28]/15 p-5 sm:p-7 shadow-sm">
          {!user ? (
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-display text-lg sm:text-xl uppercase text-[#25100E]">
                  Tried {productName}?
                </h4>
                <p className="text-xs sm:text-sm text-[#522C28]/75 font-medium mt-0.5">
                  Sign in with Google or Email to leave a rating and upload photos of your pack.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className="px-6 py-3 rounded-full bg-[#25100E] hover:bg-[#D73B3A] text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center gap-2 cursor-pointer transition-colors shrink-0"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Sign In to Review</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-display text-lg uppercase text-[#25100E]">
                    Write a Review as {user.fullName}
                  </h4>
                  <p className="text-xs text-[#522C28]/70 font-medium">
                    Rate your crunch and attach up to 4 product photos.
                  </p>
                </div>

                {/* Star Picker */}
                <div className="flex items-center gap-1 bg-[#FFF8EE] px-3 py-1.5 rounded-full border border-[#522C28]/15">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-0.5 cursor-pointer hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= rating
                            ? "fill-amber-400 text-amber-500"
                            : "text-[#522C28]/25"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="text"
                placeholder="Review headline (optional, e.g., Super crispy & bold!)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={100}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8EE] border border-[#522C28]/20 text-xs sm:text-sm font-semibold text-[#25100E] focus:outline-none focus:border-[#D73B3A]"
              />

              <textarea
                required
                rows={3}
                placeholder="Tell other snackers what you liked about the flavour and crunch..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                maxLength={1000}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FFF8EE] border border-[#522C28]/20 text-xs sm:text-sm font-semibold text-[#25100E] focus:outline-none focus:border-[#D73B3A]"
              />

              {/* Photo Upload + Previews */}
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF8EE] hover:bg-[#FAECE7] border border-[#522C28]/20 text-xs font-black text-[#25100E] cursor-pointer transition-colors">
                  {uploading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#D73B3A]" />
                  ) : (
                    <Camera className="w-4 h-4 text-[#D73B3A]" />
                  )}
                  <span>{uploading ? "Uploading..." : `Add Photos (${images.length}/4)`}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    multiple
                    disabled={uploading || images.length >= 4}
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>

                {images.map((url, idx) => (
                  <div
                    key={url + idx}
                    className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#522C28]/20 bg-[#FFF8EE]"
                  >
                    <img src={url} alt={`Review upload ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label="Remove photo"
                      className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              {error && (
                <p className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}
              {successMsg && (
                <p className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                  {successMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting || uploading}
                className="px-6 py-3 rounded-full bg-[#D73B3A] hover:bg-[#B82928] disabled:opacity-60 text-white font-black text-xs uppercase tracking-wider shadow-md cursor-pointer transition-colors"
              >
                {submitting ? "Publishing..." : "Submit Review"}
              </button>
            </form>
          )}
        </div>

        {/* Submitted Reviews List */}
        {loading ? (
          <p className="text-xs font-bold text-[#522C28]/60 text-center py-6">
            Loading customer reviews...
          </p>
        ) : reviews.length === 0 ? (
          <div className="p-6 rounded-3xl bg-white/70 border border-[#522C28]/10 text-center text-xs sm:text-sm font-semibold text-[#522C28]/70">
            No customer reviews yet for {productName}—be the first to share your thoughts and photos!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-3xl bg-white border border-[#522C28]/15 shadow-xs space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-3.5 h-3.5 ${
                            n <= rev.rating ? "fill-amber-400 text-amber-500" : "text-[#522C28]/20"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-[#522C28]/60">
                      {new Date(rev.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  {rev.title && (
                    <h5 className="font-black text-sm text-[#25100E]">{rev.title}</h5>
                  )}
                  <p className="text-xs sm:text-sm text-[#522C28]/85 leading-relaxed">
                    {rev.comment}
                  </p>

                  {rev.images && rev.images.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {rev.images.map((imgUrl, i) => (
                        <button
                          key={imgUrl + i}
                          type="button"
                          onClick={() => setLightboxImage(imgUrl)}
                          className="w-16 h-16 rounded-xl overflow-hidden border border-[#522C28]/15 hover:scale-105 transition-transform cursor-pointer"
                        >
                          <img
                            src={imgUrl}
                            alt={`Customer photo ${i + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-[#522C28]/10 flex items-center justify-between text-xs">
                  <span className="font-black text-[#25100E]">{rev.userName}</span>
                  {rev.verifiedPurchase && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      Verified Buyer
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Photo Lightbox */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[210] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close photo"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImage}
            alt="Customer review photo"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        intent="general"
        title="Sign In to Write a Review"
        subtitle="Log in with Google or Email to rate this flavour and share your photos."
      />
    </section>
  );
}
