"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  MapPin,
  Plane,
  Building2,
  Utensils,
  Car,
  ArrowRight,
  ArrowUpRight,
  Award,
  ShieldCheck,
  BadgeDollarSign,
  Mountain,
  Heart,
  Zap,
  Star,
  Calendar,
  Compass,
} from "lucide-react";
import type {
  Destination,
  TravelPackage,
  ThemeItem,
  BlogPost,
  Testimonial,
} from "@/lib/types";
import { useUI } from "./UIProvider";

export function HomeSections({
  destinations,
  packages,
  themes,
  blogs,
  testimonials,
}: {
  destinations: Destination[];
  packages: TravelPackage[];
  themes: ThemeItem[];
  blogs: BlogPost[];
  testimonials: Testimonial[];
}) {
  const router = useRouter();
  const { openFeedback, openEnquiry } = useUI();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuickTheme, setSelectedQuickTheme] = useState("");

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("destination", searchQuery.trim());
    if (selectedQuickTheme) params.set("theme", selectedQuickTheme);
    const qs = params.toString();
    router.push(qs ? `/packages?${qs}` : "/packages");
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. EDITORIAL SPLIT HERO */}
      <section className="relative bg-teal-deep pb-14 pt-24 text-white sm:pb-28 sm:pt-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#f4a261] backdrop-blur-xs">
              <Compass className="h-3.5 w-3.5" />
              Curated Journeys Across India &amp; Beyond
            </span>

            <h1 className="font-display mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Travel Smarter, <br />
              Experience <span className="text-[#e07a5f]">More.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Handcrafted holiday packages, boutique resorts, luxury ocean
              cruises, and express visa assistance—designed around your pace by
              TRAVELO specialists.
            </p>

            {/* Floating Search Card */}
            <form
              onSubmit={handleHeroSearch}
              className="mt-8 rounded-2xl bg-white p-2 text-[#182226] shadow-2xl sm:p-2.5"
            >
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                <div className="flex items-center gap-2.5 rounded-xl bg-[#faf7f2] px-3.5 py-2.5 sm:col-span-5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#0f4c5c]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Where do you want to go?"
                    className="min-w-0 w-full bg-transparent text-base font-medium placeholder:text-gray-400 focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="flex items-center rounded-xl bg-[#faf7f2] px-3.5 py-2.5 sm:col-span-4">
                  <select
                    value={selectedQuickTheme}
                    onChange={(e) => setSelectedQuickTheme(e.target.value)}
                    className="min-w-0 w-full bg-transparent text-base font-medium text-gray-700 focus:outline-none sm:text-sm"
                  >
                    <option value="">All Travel Styles</option>
                    {themes.map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#e07a5f] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#c96449] sm:col-span-3 sm:text-sm"
                >
                  <Search className="h-4 w-4" />
                  Search
                </button>
              </div>
            </form>

            {/* Quick Trust Metrics */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 text-xs sm:flex sm:flex-wrap sm:gap-8">
              <div>
                <p className="text-xl font-bold text-white">10,000+</p>
                <p className="text-white/70">Happy Travelers</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#f4a261]">50+</p>
                <p className="text-white/70">Curated Destinations</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white">99%</p>
                <p className="text-white/70">Visa Approval Rate</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#f4a261]">24/7</p>
                <p className="text-white/70">Trip Concierge</p>
              </div>
            </div>
          </div>

          {/* Right Editorial Photo Collage */}
          <div className="hidden grid-cols-2 gap-4 lg:col-span-5 lg:grid">
            <div className="space-y-4 pt-8">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=700&q=80"
                  alt="Alpine mountain adventure"
                  className="h-60 w-full object-cover"
                />
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                <p className="text-xs font-semibold text-[#f4a261]">
                  CUSTOM ITINERARIES
                </p>
                <p className="mt-1 text-xs text-white/85">
                  Every trip tailored to your dates, budget, and travel style.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=700&q=80"
                  alt="Tropical escape"
                  className="h-72 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=700&q=80"
                  alt="City skyline"
                  className="h-36 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TOP DESTINATIONS (BENTO / GRID) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#e07a5f]">
              Handpicked Places
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#182226]">
              Top Destinations to Explore
            </h2>
          </div>
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0f4c5c] px-5 py-2 text-xs font-semibold text-[#0f4c5c] transition hover:bg-[#0f4c5c] hover:text-white"
          >
            View All Destinations <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.slice(0, 8).map((dest, idx) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.slug}`}
              className={`group relative overflow-hidden rounded-3xl shadow-sm ${
                idx === 0 || idx === 5 ? "h-56 sm:col-span-2 sm:h-72" : "h-56 sm:h-72"
              }`}
            >
              <img
                src={dest.image_url}
                alt={dest.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-xs transition group-hover:bg-[#e07a5f]">
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#f4a261]">
                  {dest.country} · {dest.activities_count} Activities
                </span>
                <h3 className="font-display mt-0.5 text-2xl font-bold">
                  {dest.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PACKAGES (3-COLUMN GRID) */}
      <section className="bg-sand-soft py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#e07a5f]">
                Best Sellers
              </span>
              <h2 className="font-display mt-1 text-3xl font-bold text-[#182226]">
                Curated Holiday Packages
              </h2>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f4c5c] hover:text-[#e07a5f]"
            >
              Browse All Packages <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.slice(0, 6).map((pkg) => (
              <div
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200/70 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={pkg.image_url}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {pkg.badge_text && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#e07a5f] px-3 py-1 text-[11px] font-bold text-white shadow">
                      {pkg.badge_text}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0f4c5c] shadow">
                    {pkg.duration_nights}N / {pkg.duration_days}D
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#0f4c5c]">
                      <span className="uppercase tracking-wide">
                        {pkg.theme_name}
                      </span>
                      <div className="flex items-center gap-2 text-gray-400">
                        {pkg.includes_flight && <Plane className="h-3.5 w-3.5" />}
                        {pkg.includes_hotel && <Building2 className="h-3.5 w-3.5" />}
                        {pkg.includes_meals && <Utensils className="h-3.5 w-3.5" />}
                        {pkg.includes_transfer && <Car className="h-3.5 w-3.5" />}
                      </div>
                    </div>

                    <h3 className="mt-2 line-clamp-2 text-lg font-bold text-[#182226] group-hover:text-[#0f4c5c]">
                      {pkg.title}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-gray-500">
                      <MapPin className="h-3.5 w-3.5 text-[#e07a5f]" />
                      {pkg.location_label}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                      <span className="block text-[10px] uppercase text-gray-400">
                        Starting From
                      </span>
                      <span className="text-base font-bold text-[#0f4c5c]">
                        {pkg.price_display}
                      </span>
                    </div>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0f4c5c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#e07a5f]"
                    >
                      Details <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TRAVEL STYLES (THEMES) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#e07a5f]">
            Choose Your Vibe
          </span>
          <h2 className="font-display mt-1 text-3xl font-bold text-[#182226]">
            Explore by Travel Style
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {themes.map((theme) => (
            <Link
              key={theme.id}
              href={`/packages?theme=${encodeURIComponent(theme.name)}`}
              className="group relative h-40 overflow-hidden rounded-2xl shadow-sm"
            >
              <img
                src={theme.image_url}
                alt={theme.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a2e38]/85 via-black/20 to-transparent" />
              <p className="absolute bottom-3 left-3 right-3 text-xs font-bold text-white sm:text-sm">
                {theme.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. WHY TRAVELO (DARK TEAL BAND) */}
      <section className="bg-teal-deep py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#f4a261]">
                The TRAVELO Promise
              </span>
              <h2 className="font-display mt-1 text-3xl font-bold">
                Why Travelers Choose Us
              </h2>
            </div>
            <button
              onClick={() => openEnquiry({ enquiryType: "general" })}
              className="rounded-full bg-[#e07a5f] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#c96449]"
            >
              Speak to an Expert
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Award,
                title: "Dedicated Travel Designers",
                desc: "Every itinerary is crafted by specialists who know the destination firsthand.",
              },
              {
                icon: ShieldCheck,
                title: "Verified Stays & Transfers",
                desc: "Hand-vetted hotels, licensed drivers, and 24/7 on-trip concierge support.",
              },
              {
                icon: BadgeDollarSign,
                title: "Transparent Pricing",
                desc: "Clear inclusions with competitive partner rates and zero hidden surprises.",
              },
              {
                icon: Mountain,
                title: "Iconic & Hidden Gems",
                desc: "Blend bucket-list landmarks with authentic local experiences.",
              },
              {
                icon: Heart,
                title: "Tailored for Every Occasion",
                desc: "Honeymoons, family holidays, group departures, and luxury cruises.",
              },
              {
                icon: Zap,
                title: "Fast Quotes & Visas",
                desc: "Rapid custom proposals and high-approval visa documentation.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-xs"
                >
                  <Icon className="h-7 w-7 text-[#f4a261]" />
                  <h3 className="mt-3 text-base font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS (3-COLUMN GRID) */}
      <section className="bg-sand-soft py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#e07a5f]">
                Verified Reviews
              </span>
              <h2 className="font-display mt-1 text-3xl font-bold text-[#182226]">
                Stories from TRAVELO Guests
              </h2>
            </div>
            <button
              onClick={openFeedback}
              className="rounded-full bg-[#0f4c5c] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0a3642]"
            >
              Write Feedback
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-3xl border border-gray-200/70 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#f4a261] text-[#f4a261]"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-gray-700">
                    “{t.review}”
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f4c5c] text-sm font-bold text-white">
                    {t.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#182226]">{t.name}</p>
                    <p className="text-[11px] text-gray-400">Verified Guest</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. JOURNAL & ABOUT SPLIT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#e07a5f]">
              Travel Journal
            </span>
            <h2 className="font-display mt-1 text-3xl font-bold text-[#182226]">
              Guides &amp; Inspiration
            </h2>
          </div>
          <Link
            href="/blogs"
            className="text-xs font-bold text-[#0f4c5c] hover:text-[#e07a5f]"
          >
            All Articles →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {blogs.slice(0, 4).map((blog) => (
            <Link
              key={blog.id}
              href={`/blogs/${blog.slug}`}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xs transition hover:shadow-lg"
            >
              <img
                src={blog.image_url}
                alt={blog.title}
                className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="p-4">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#e07a5f]">
                  <Calendar className="h-3 w-3" />
                  {blog.published_at}
                </p>
                <h3 className="mt-1.5 line-clamp-2 text-sm font-bold text-[#182226] group-hover:text-[#0f4c5c]">
                  {blog.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-gray-500">
                  {blog.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
