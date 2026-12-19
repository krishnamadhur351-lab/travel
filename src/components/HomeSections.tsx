"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Plane,
  Building2,
  Utensils,
  Car,
  ArrowRight,
  Award,
  ShieldCheck,
  BadgeDollarSign,
  Mountain,
  Heart,
  Zap,
  Star,
  Calendar,
} from "lucide-react";
import type {
  Destination,
  TravelPackage,
  ThemeItem,
  BlogPost,
  Testimonial,
} from "@/lib/types";
import { useUI } from "./UIProvider";

const HERO_SLIDES = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1800&q=85",
];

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
  const { openFeedback } = useUI();

  const [heroIndex, setHeroIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [themeSlide, setThemeSlide] = useState(0);

  const destRef = useRef<HTMLDivElement>(null);
  const pkgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (themes.length <= 1) return;
    const t = setInterval(() => {
      setThemeSlide((i) => (i + 1) % Math.min(themes.length, 4));
    }, 4000);
    return () => clearInterval(t);
  }, [themes.length]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(
      q ? `/packages?destination=${encodeURIComponent(q)}` : "/packages"
    );
  };

  const scrollRow = (
    ref: React.RefObject<HTMLDivElement | null>,
    dir: "left" | "right"
  ) => {
    if (!ref.current) return;
    const amount = dir === "left" ? -340 : 340;
    ref.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  const currentReview =
    testimonials[activeTestimonial] || testimonials[0] || null;

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-slate-900">
        {HERO_SLIDES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt={`Travel destination backdrop ${idx + 1}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              idx === heroIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-black/45" />

        <div className="relative z-10 mx-auto w-full max-w-3xl px-4 pt-12 text-center text-white">
          <h1 className="text-4xl font-bold tracking-tight drop-shadow-md sm:text-5xl md:text-6xl">
            Best places to visit
          </h1>
          <p className="mt-3 text-sm text-white/90 sm:text-base">
            Curated holiday packages, luxury cruises, hotels &amp; seamless visa
            assistance
          </p>

          <form
            onSubmit={handleHeroSearch}
            className="mx-auto mt-8 flex max-w-2xl items-center overflow-hidden rounded-full bg-white p-1.5 shadow-2xl"
          >
            <div className="flex flex-1 items-center gap-2.5 px-4">
              <MapPin className="h-5 w-5 shrink-0 text-[#0017b5]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Destination You Are Searching For.."
                className="w-full py-2 text-sm text-[#1a1a1a] placeholder:text-gray-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="flex shrink-0 items-center gap-2 rounded-full bg-[#0017b5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#00118a]"
            >
              <Search className="h-4 w-4" />
              Explore
            </button>
          </form>

          {/* Hero dots */}
          <div className="mt-6 flex justify-center gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setHeroIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === heroIndex ? "w-7 bg-[#fc893b]" : "w-2.5 bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. TOP DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1a1a1a] sm:text-3xl">
            Top Destination By Our Travel Experts
          </h2>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#0017b5]">
            UNLIMITED CHOICES | BEST PRICES | HAPPY MEMORIES | HOT DEALS
          </p>
        </div>

        <div className="relative mt-10">
          <button
            onClick={() => scrollRow(destRef, "left")}
            aria-label="Scroll destinations left"
            className="absolute -left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0017b5] shadow-lg hover:bg-[#0017b5] hover:text-white md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            ref={destRef}
            className="no-scrollbar flex gap-5 overflow-x-auto scroll-smooth pb-2"
          >
            {destinations.map((dest) => (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="group relative h-80 w-64 shrink-0 overflow-hidden rounded-xl shadow-md"
              >
                <img
                  src={dest.image_url}
                  alt={dest.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <h3 className="text-xl font-bold">{dest.name}</h3>
                  <p className="text-xs text-white/80">
                    {dest.activities_count} Activities &amp; Packages
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-white/40 bg-white/20 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition group-hover:bg-[#0017b5] group-hover:border-[#0017b5]">
                    Explore <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <button
            onClick={() => scrollRow(destRef, "right")}
            aria-label="Scroll destinations right"
            className="absolute -right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0017b5] shadow-lg hover:bg-[#0017b5] hover:text-white md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* 3. EXPLORE BEST SELLING PACKAGES */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#1a1a1a] sm:text-3xl">
              Explore Best Selling Packages
            </h2>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-widest text-[#0017b5]">
              UNLIMITED CHOICES | BEST PRICES | HAPPY MEMORIES | HOT DEALS
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollRow(pkgRef, "left")}
              aria-label="Previous packages"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-[#0017b5] hover:bg-[#0017b5] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollRow(pkgRef, "right")}
              aria-label="Next packages"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-[#0017b5] hover:bg-[#0017b5] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link
              href="/packages"
              className="ml-2 text-xs font-semibold text-[#0017b5] hover:underline"
            >
              View All →
            </Link>
          </div>
        </div>

        <div
          ref={pkgRef}
          className="no-scrollbar mt-8 flex gap-6 overflow-x-auto scroll-smooth pb-4"
        >
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="flex w-80 shrink-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:w-[360px]"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={pkg.image_url}
                  alt={pkg.title}
                  className="h-full w-full object-cover"
                />
                {pkg.badge_text && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#0017b5] px-3 py-1 text-[11px] font-semibold text-white shadow">
                    {pkg.badge_text}
                  </span>
                )}
              </div>

              {/* Overlapping duration + inclusion bar */}
              <div className="relative mx-4 -mt-5 flex items-center justify-between rounded-xl bg-white px-4 py-2.5 shadow-md">
                <span className="text-xs font-semibold text-[#0017b5]">
                  {pkg.duration_nights} Nights / {pkg.duration_days} Days
                </span>
                <div className="flex items-center gap-2 text-gray-500">
                  {pkg.includes_flight && <Plane className="h-3.5 w-3.5" />}
                  {pkg.includes_hotel && <Building2 className="h-3.5 w-3.5" />}
                  {pkg.includes_meals && <Utensils className="h-3.5 w-3.5" />}
                  {pkg.includes_transfer && <Car className="h-3.5 w-3.5" />}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="line-clamp-2 text-base font-bold text-[#1a1a1a]">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
                    <MapPin className="h-3.5 w-3.5 text-[#fc893b]" />
                    {pkg.location_label}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                  <div>
                    <span className="block text-[10px] uppercase text-gray-400">
                      Starting Price
                    </span>
                    <span className="text-sm font-bold text-[#1a1a1a]">
                      {pkg.price_display}
                    </span>
                  </div>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0017b5]/10 px-4 py-2 text-xs font-semibold text-[#0017b5] transition hover:bg-[#0017b5] hover:text-white"
                  >
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. EXPLORE DESTINATIONS BY THEME */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold text-[#1a1a1a] sm:text-3xl">
            Explore Destinations By Theme
          </h2>
          <p className="mt-1.5 text-xs font-semibold uppercase tracking-widest text-[#0017b5]">
            PICK YOUR STYLE OF TRAVEL
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {themes.map((theme) => (
              <Link
                key={theme.id}
                href={`/packages?theme=${encodeURIComponent(theme.name)}`}
                className="flex items-center gap-3.5 rounded-xl bg-gray-100/80 p-2.5 transition hover:bg-[#0017b5] hover:text-white group"
              >
                <img
                  src={theme.image_url}
                  alt={theme.name}
                  className="h-14 w-14 shrink-0 rounded-lg object-cover"
                />
                <span className="text-sm font-semibold">{theme.name}</span>
              </Link>
            ))}
          </div>

          <div className="relative min-h-[280px] overflow-hidden rounded-2xl shadow-lg lg:col-span-5">
            {themes.slice(0, 4).map((t, idx) => (
              <div
                key={t.id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  idx === themeSlide ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <img
                  src={t.image_url}
                  alt={t.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="rounded-full bg-[#fc893b] px-3 py-1 text-[11px] font-semibold">
                    Featured Theme
                  </span>
                  <h3 className="mt-2 text-2xl font-bold">{t.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY US? */}
      <section className="bg-topo-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-script text-4xl text-[#0017b5]">
              Why us ?
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#1a1a1a] sm:text-3xl">
              We Make All The Process Easy
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Award,
                title: "Best Travel Agent",
                desc: "Handpicked itineraries crafted by experienced destination specialists.",
              },
              {
                icon: ShieldCheck,
                title: "Trust & Safety",
                desc: "Verified hotels, licensed guides, and 24/7 on-trip assistance.",
              },
              {
                icon: BadgeDollarSign,
                title: "Best Price Guarantee",
                desc: "Transparent pricing with exclusive partner discounts and zero hidden fees.",
              },
              {
                icon: Mountain,
                title: "Beautiful Places",
                desc: "Access iconic landmarks and hidden gems across India and the globe.",
              },
              {
                icon: Heart,
                title: "Passionate Travel",
                desc: "Personalized touches for honeymoons, family vacations, and group tours.",
              },
              {
                icon: Zap,
                title: "Fast Booking",
                desc: "Quick quotes, instant confirmations, and streamlined visa support.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl bg-white/80 p-6 shadow-xs backdrop-blur-xs"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#0017b5] shadow-md">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1a1a1a]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. LATEST NEWS AND INSPIRATIONAL BLOG */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#1a1a1a] sm:text-3xl">
              Latest News And Inspirational Blog
            </h2>
            <p className="mt-1.5 text-xs font-semibold uppercase tracking-widest text-[#0017b5]">
              TRAVEL STORIES, GUIDES &amp; TIPS
            </p>
          </div>
          <Link
            href="/blogs"
            className="text-xs font-semibold text-[#0017b5] hover:underline"
          >
            Read All Blogs →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {blogs.slice(0, 4).map((blog) => (
            <Link
              key={blog.id}
              href={`/blogs/${blog.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-lg sm:flex-row"
            >
              <img
                src={blog.image_url}
                alt={blog.title}
                className="h-48 w-full shrink-0 object-cover sm:h-auto sm:w-48"
              />
              <div className="flex flex-col justify-between p-5">
                <div>
                  <h3 className="text-base font-bold text-[#1a1a1a] group-hover:text-[#0017b5]">
                    {blog.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-gray-600">
                    {blog.excerpt}
                  </p>
                </div>
                <p className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-[#fc893b]">
                  <Calendar className="h-3.5 w-3.5" />
                  {blog.published_at}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section className="relative overflow-hidden bg-topo-cream py-16">
        <span className="pointer-events-none absolute left-6 top-6 select-none text-8xl font-black text-[#0017b5]/10">
          “
        </span>
        <span className="pointer-events-none absolute bottom-6 right-6 select-none text-8xl font-black text-[#0017b5]/10">
          ”
        </span>

        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="font-script text-4xl text-[#0017b5]">
            Testimonials
          </span>
          <h2 className="mt-1 text-2xl font-bold text-[#1a1a1a] sm:text-3xl">
            Customer Reviews
          </h2>

          <button
            onClick={openFeedback}
            className="mt-4 rounded-full bg-[#0017b5] px-6 py-2 text-xs font-semibold text-white shadow transition hover:bg-[#00118a]"
          >
            Write Feedback
          </button>

          {currentReview && (
            <div className="mt-8 rounded-2xl bg-white/85 p-8 shadow-sm backdrop-blur-xs">
              <p className="text-base font-medium leading-relaxed text-[#0017b5] sm:text-lg">
                “{currentReview.review}”
              </p>

              <div className="mt-6 flex flex-col items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fc893b] text-lg font-bold text-white shadow">
                  {currentReview.name.charAt(0).toUpperCase()}
                </div>
                <div className="mt-3 flex gap-1">
                  {Array.from({ length: currentReview.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-emerald-500 text-emerald-500"
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#1a1a1a]">
                  {currentReview.name}
                </p>
              </div>
            </div>
          )}

          {testimonials.length > 1 && (
            <div className="mt-6 flex justify-center gap-2">
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTestimonial(idx)}
                  aria-label={`View review ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === activeTestimonial
                      ? "w-7 bg-[#0017b5]"
                      : "w-2.5 bg-[#0017b5]/30"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8. ABOUT US */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80"
              alt="Friends traveling together"
              className="h-96 w-full object-cover"
            />
            <div className="absolute bottom-5 left-5 rounded-2xl bg-[#0017b5]/90 px-5 py-3 text-white backdrop-blur-xs">
              <p className="font-script text-3xl text-[#fc893b]">
                Time to explore
              </p>
              <p className="text-xs text-white/90">
                10,000+ Happy Travelers Worldwide
              </p>
            </div>
          </div>

          <div>
            <span className="font-script text-4xl text-[#0017b5]">
              About Us
            </span>
            <h2 className="mt-1 text-3xl font-bold leading-tight text-[#1a1a1a]">
              We Help You Planning Your Journey
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              At TravelCults, we believe every journey should be effortless,
              memorable, and tailored to your exact pace. From romantic
              honeymoons in Kashmir and Bali to corporate retreats, luxury
              cruises, and express visa processing, our dedicated travel experts
              handle every detail with care.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              With offices in New Delhi and Hanoi, we bring local insider
              expertise and 24/7 support to every booking.
            </p>
            <Link
              href="/about-us"
              className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-[#fc893b] px-6 py-2.5 text-sm font-semibold text-[#1a1a1a] transition hover:bg-[#fc893b] hover:text-white"
            >
              Learn More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
