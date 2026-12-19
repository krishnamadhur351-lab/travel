"use client";

import React, { useEffect, useState } from "react";
import { X, CheckCircle2, MapPin, Calendar, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  destinations: { id: string; name: string; slug: string }[];
  defaults?: {
    enquiryType?: string;
    referenceTitle?: string;
    destination?: string;
  };
}

export function EnquiryModal({
  open,
  onClose,
  destinations,
  defaults,
}: EnquiryModalProps) {
  const [destination, setDestination] = useState(defaults?.destination || "");
  const [startDate, setStartDate] = useState("");
  const [nights, setNights] = useState("4");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [comments, setComments] = useState("");
  const [confirmSend, setConfirmSend] = useState("yes");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setDestination(defaults?.destination || "");
      setSubmitted(false);
      setError("");
    }
  }, [open, defaults]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (confirmSend !== "yes") {
      setError("Please select Yes to confirm sending your query.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: insertErr } = await supabase.from("enquiries").insert({
        enquiry_type: defaults?.enquiryType || "general",
        reference_title: defaults?.referenceTitle || null,
        destination: destination || defaults?.referenceTitle || "Custom",
        start_date: startDate || null,
        nights: nights ? Number(nights) : null,
        adults: adults ? Number(adults) : 2,
        children: children ? Number(children) : 0,
        name,
        country_code: countryCode,
        phone,
        email,
        comments: comments || null,
      });
      if (insertErr) throw insertErr;
      setSubmitted(true);
      setName("");
      setPhone("");
      setEmail("");
      setComments("");
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Failed to submit enquiry."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-[#0f4c5c] px-6 py-4 text-white">
          <div>
            <h2 className="text-lg font-semibold">
              {defaults?.referenceTitle
                ? `Enquiry: ${defaults.referenceTitle}`
                : "Plan Your Dream Trip"}
            </h2>
            <p className="text-xs text-white/80">
              Share your travel preferences and our experts will respond within
              30 minutes.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="rounded-full p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <CheckCircle2 className="mb-3 h-14 w-14 text-emerald-500" />
            <h3 className="text-xl font-bold text-[#1a1a1a]">
              Enquiry Received!
            </h3>
            <p className="mt-2 max-w-md text-sm text-gray-600">
              Thank you for contacting TRAVELO. Our travel specialist will
              reach out shortly with a customized itinerary and best quote.
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-[#0f4c5c] px-8 py-2.5 text-sm font-medium text-white transition hover:bg-[#0a3642]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#0f4c5c]">
                <MapPin className="h-4 w-4" />
                Destination and Duration
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Destination
                  </label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  >
                    <option value="">Select Destination</option>
                    {destinations.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                    <option value="Custom International">
                      Custom International
                    </option>
                    <option value="Custom Domestic">Custom Domestic</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 flex items-center gap-1 text-xs font-medium text-gray-700">
                    <Calendar className="h-3.5 w-3.5" /> Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    No. of Nights
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={nights}
                    onChange={(e) => setNights(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Adults
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={adults}
                    onChange={(e) => setAdults(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Children
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={children}
                    onChange={(e) => setChildren(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-5">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#0f4c5c]">
                <Users className="h-4 w-4" />
                Guest Details
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Code
                  </label>
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  >
                    <option value="+91">+91 (India)</option>
                    <option value="+971">+971 (UAE)</option>
                    <option value="+1">+1 (USA/CA)</option>
                    <option value="+44">+44 (UK)</option>
                    <option value="+84">+84 (Vietnam)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-medium text-gray-700">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="9958336902"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-xs font-medium text-gray-700">
                  Comments / Special Requests
                </label>
                <textarea
                  rows={3}
                  placeholder="Hotel category, flight preferences, special occasion..."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#0f4c5c] focus:outline-none"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-gray-50 px-4 py-3 text-xs">
                <span className="font-medium text-gray-700">
                  I want to send this query
                </span>
                <div className="flex items-center gap-4">
                  <label className="flex cursor-pointer items-center gap-1.5">
                    <input
                      type="radio"
                      name="confirmSend"
                      value="yes"
                      checked={confirmSend === "yes"}
                      onChange={() => setConfirmSend("yes")}
                    />
                    Yes
                  </label>
                  <label className="flex cursor-pointer items-center gap-1.5">
                    <input
                      type="radio"
                      name="confirmSend"
                      value="no"
                      checked={confirmSend === "no"}
                      onChange={() => setConfirmSend("no")}
                    />
                    No
                  </label>
                </div>
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                {error}
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-lg bg-[#0f4c5c] px-8 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0a3642] disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
