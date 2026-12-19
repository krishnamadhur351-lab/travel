"use client";

import React, { useState } from "react";
import { X, Star, ShieldCheck, Clock, Headphones, Sparkles, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function FeedbackModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: err } = await supabase.from("testimonials").insert({
        name,
        email,
        mobile,
        review,
        rating,
        is_approved: false,
      });
      if (err) throw err;
      setSubmitted(true);
      setName("");
      setEmail("");
      setMobile("");
      setReview("");
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Could not submit feedback."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      onClick={() => {
        setSubmitted(false);
        onClose();
      }}
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <button
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          aria-label="Close feedback modal"
          className="absolute right-4 top-4 z-10 rounded-full bg-gray-100 p-1.5 text-gray-600 hover:bg-gray-200"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-5">
          {/* Left sidebar */}
          <div className="bg-[#faf7f2] p-6 md:col-span-2">
            <h3 className="text-lg font-bold text-[#0f4c5c]">How It Works</h3>
            <ol className="mt-4 space-y-3 text-xs text-gray-700">
              <li className="flex gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0f4c5c] text-[11px] font-bold text-white">
                  1
                </span>
                Share your travel experience with our team and fellow travelers.
              </li>
              <li className="flex gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0f4c5c] text-[11px] font-bold text-white">
                  2
                </span>
                Our quality team reviews every feedback submission.
              </li>
              <li className="flex gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0f4c5c] text-[11px] font-bold text-white">
                  3
                </span>
                Approved reviews are featured on our homepage!
              </li>
            </ol>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-gray-200 pt-5 text-[11px] font-medium text-gray-700">
              <div className="flex flex-col items-center rounded-lg bg-white p-2.5 text-center shadow-xs">
                <ShieldCheck className="mb-1 h-5 w-5 text-[#0f4c5c]" />
                Lowest Price Guarantee
              </div>
              <div className="flex flex-col items-center rounded-lg bg-white p-2.5 text-center shadow-xs">
                <Clock className="mb-1 h-5 w-5 text-[#0f4c5c]" />
                Fast Secured Bookings
              </div>
              <div className="flex flex-col items-center rounded-lg bg-white p-2.5 text-center shadow-xs">
                <Headphones className="mb-1 h-5 w-5 text-[#0f4c5c]" />
                24 * 7 Support
              </div>
              <div className="flex flex-col items-center rounded-lg bg-white p-2.5 text-center shadow-xs">
                <Sparkles className="mb-1 h-5 w-5 text-[#e07a5f]" />
                Enjoy Exciting Deals
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="p-6 md:col-span-3">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <CheckCircle2 className="mb-3 h-12 w-12 text-emerald-500" />
                <h4 className="text-lg font-bold text-[#1a1a1a]">
                  Thank You for Your Feedback!
                </h4>
                <p className="mt-2 text-xs text-gray-600">
                  Your review has been submitted and will appear once approved by
                  our team.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="mt-5 rounded-full bg-[#0f4c5c] px-6 py-2 text-xs font-semibold text-white"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  Write Your Feedback
                </h3>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700">
                      Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-gray-700">
                      Mobile No.
                    </label>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Rating
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-0.5"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            star <= rating
                              ? "fill-emerald-500 text-emerald-500"
                              : "text-gray-300"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Your Review *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Tell us about your journey with TRAVELO..."
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  />
                </div>
                {error && <p className="text-xs text-red-600">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-[#0f4c5c] py-2.5 text-sm font-semibold text-white transition hover:bg-[#0a3642] disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
