"use client";

import React, { useState } from "react";
import {
  MapPin,
  Clock,
  Plane,
  Building2,
  Utensils,
  Car,
  CheckCircle2,
  XCircle,
  MessageCircle,
  Mail,
} from "lucide-react";
import type { TravelPackage } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";

export function PackageDetailClient({ pkg }: { pkg: TravelPackage }) {
  const [activeTab, setActiveTab] = useState<
    "summary" | "itinerary" | "inclusions" | "policy"
  >("summary");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [comments, setComments] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleBookingEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: err } = await supabase.from("enquiries").insert({
        enquiry_type: "package",
        reference_title: pkg.title,
        destination: pkg.location_label,
        start_date: travelDate || null,
        nights: pkg.duration_nights,
        name,
        phone,
        email,
        comments: comments || null,
      });
      if (err) throw err;
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setComments("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to submit.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fc893b]/15 px-3 py-1 text-xs font-semibold text-[#fc893b]">
            <Clock className="h-3.5 w-3.5" />
            {pkg.duration_nights} Nights / {pkg.duration_days} Days
          </span>
          <h1 className="mt-2 text-2xl font-bold text-[#1a1a1a] sm:text-3xl">
            {pkg.title}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
            <MapPin className="h-4 w-4 text-[#0017b5]" />
            {pkg.location_label}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/919958336902?text=${encodeURIComponent(
              `Hi TravelCults, I am interested in ${pkg.title}`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href="mailto:info@travelcults.com"
            className="inline-flex items-center gap-2 rounded-full border border-[#0017b5] px-4 py-2 text-xs font-semibold text-[#0017b5] hover:bg-[#0017b5] hover:text-white"
          >
            <Mail className="h-4 w-4" />
            Email Us
          </a>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Content */}
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-2xl shadow-md">
            <img
              src={pkg.image_url}
              alt={pkg.title}
              className="h-80 w-full object-cover sm:h-96"
            />
          </div>

          {/* Tour Includes Bar */}
          <div className="mt-6 flex flex-wrap items-center gap-6 rounded-2xl bg-[#f7f3ee] px-6 py-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0017b5]">
              Tour Includes:
            </span>
            {pkg.includes_flight && (
              <span className="flex items-center gap-1.5 text-xs font-medium">
                <Plane className="h-4 w-4 text-[#fc893b]" /> Flights
              </span>
            )}
            {pkg.includes_hotel && (
              <span className="flex items-center gap-1.5 text-xs font-medium">
                <Building2 className="h-4 w-4 text-[#fc893b]" /> Hotels
              </span>
            )}
            {pkg.includes_meals && (
              <span className="flex items-center gap-1.5 text-xs font-medium">
                <Utensils className="h-4 w-4 text-[#fc893b]" /> Meals
              </span>
            )}
            {pkg.includes_transfer && (
              <span className="flex items-center gap-1.5 text-xs font-medium">
                <Car className="h-4 w-4 text-[#fc893b]" /> Transfers
              </span>
            )}
          </div>

          {/* Navigation Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 rounded-xl bg-[#0017b5] p-2 text-white">
            {[
              { id: "summary", label: "Summary" },
              { id: "itinerary", label: "Itinerary" },
              { id: "inclusions", label: "Inclusions & Exclusions" },
              { id: "policy", label: "Policy & Terms" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() =>
                  setActiveTab(
                    tab.id as "summary" | "itinerary" | "inclusions" | "policy"
                  )
                }
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-white text-[#0017b5]"
                    : "text-white/85 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Body */}
          <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6">
            {activeTab === "summary" && (
              <div>
                <h2 className="text-lg font-bold text-[#1a1a1a]">Overview</h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {pkg.overview}
                </p>
              </div>
            )}

            {activeTab === "itinerary" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-[#1a1a1a]">
                  Day-wise Itinerary
                </h2>
                {pkg.itinerary.map((item) => (
                  <div
                    key={item.day}
                    className="rounded-xl border border-gray-100 bg-[#f7f3ee]/60 p-4"
                  >
                    <span className="inline-block rounded-full bg-[#0017b5] px-3 py-0.5 text-[11px] font-bold text-white">
                      Day {item.day}
                    </span>
                    <h3 className="mt-2 text-sm font-bold text-[#1a1a1a]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "inclusions" && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-bold text-emerald-700">
                    Inclusions
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs text-gray-700">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-red-700">Exclusions</h3>
                  <ul className="mt-3 space-y-2 text-xs text-gray-700">
                    {pkg.exclusions.map((exc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                        {exc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "policy" && (
              <div>
                <h2 className="text-lg font-bold text-[#1a1a1a]">
                  Booking Policy &amp; Terms
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {pkg.policy_terms ||
                    "Standard TravelCults cancellation and rescheduling policy applies."}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Booking / Enquiry Form */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
            <div className="bg-[#0017b5] px-6 py-4 text-white">
              <span className="text-xs uppercase text-white/75">
                Package Price
              </span>
              <p className="text-2xl font-bold">{pkg.price_display}</p>
            </div>

            {submitted ? (
              <div className="p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                <h3 className="mt-2 font-bold text-[#1a1a1a]">
                  Request Sent!
                </h3>
                <p className="mt-1 text-xs text-gray-600">
                  Our expert will contact you with the best quote for{" "}
                  {pkg.title}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingEnquiry} className="space-y-3.5 p-6">
                <h3 className="text-sm font-bold text-[#1a1a1a]">
                  Book / Request Custom Quote
                </h3>
                <input
                  required
                  type="text"
                  placeholder="Full Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#0017b5] focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#0017b5] focus:outline-none"
                />
                <input
                  required
                  type="tel"
                  placeholder="Mobile No. *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#0017b5] focus:outline-none"
                />
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#0017b5] focus:outline-none"
                />
                <textarea
                  rows={3}
                  placeholder="Any customization requests..."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#0017b5] focus:outline-none"
                />
                {error && <p className="text-xs text-red-600">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-[#fc893b] py-2.5 text-xs font-bold text-white transition hover:bg-[#e57326] disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send Enquiry Now"}
                </button>
              </form>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
