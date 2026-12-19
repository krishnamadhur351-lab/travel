"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, MapPin, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setErr("");
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("newsletter_subscribers")
        .insert({ email });
      if (error && !error.message.includes("duplicate")) throw error;
      setSubscribed(true);
      setEmail("");
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Could not subscribe.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer id="footer" className="bg-topo-blue text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top 4-column row */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/90">
              GET UPDATES &amp; MORE
            </h4>
            <p className="mt-3 text-xs leading-relaxed text-white/80">
              Subscribe to the free newsletter and get best discount on your
              next booking.
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2.5 text-xs text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Subscribed! Watch your inbox for deals.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Mail"
                  className="w-full rounded-l-lg bg-white px-3 py-2.5 text-xs text-[#1a1a1a] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="shrink-0 rounded-r-lg bg-[#fc893b] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#e57326]"
                >
                  {loading ? "..." : "Subscribe"}
                </button>
              </form>
            )}
            {err && <p className="mt-1 text-xs text-red-300">{err}</p>}
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/90">
              CUSTOMER SUPPORT
            </h4>
            <p className="mt-3 text-xs leading-relaxed text-white/80">
              Get in touch with your accommodation &amp; travel provider.
            </p>
            <a
              href="tel:+919958336902"
              className="mt-4 inline-flex items-center gap-2 text-base font-bold text-[#fc893b] hover:underline"
            >
              <Phone className="h-4 w-4" />
              +91 9958336902
            </a>
          </div>

          {/* Home Page Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/90">
              HOME PAGE
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-white/85">
              <li>
                <Link href="/" className="hover:text-[#fc893b]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-[#fc893b]">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-[#fc893b]">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#fc893b]">
                  Contact us
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#fc893b]">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Us & Payment Badges */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/90">
              FOLLOW US
            </h4>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {[
                { label: "f", name: "Facebook", href: "https://facebook.com" },
                { label: "in", name: "LinkedIn", href: "https://linkedin.com" },
                { label: "G+", name: "Google", href: "https://google.com" },
                { label: "X", name: "X", href: "https://x.com" },
                { label: "IG", name: "Instagram", href: "https://instagram.com" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-[#0017b5] transition hover:bg-[#fc893b] hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {["AMEX", "Apple Pay", "G Pay", "Mastercard", "Shop Pay", "VISA"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="rounded bg-white px-2 py-1 text-[10px] font-bold text-[#0017b5]"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Addresses */}
        <div className="mt-12 border-t border-white/20 pt-8">
          <h5 className="text-sm font-bold text-[#fc893b]">Connect with us</h5>
          <div className="mt-4 grid grid-cols-1 gap-6 text-xs text-white/85 md:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fc893b]" />
              <div>
                <p className="font-semibold text-white">Vietnam Address</p>
                <p className="mt-0.5">
                  12 P. Hàng Vai, Hàng Bo, Hoàn Kiem, Hà Noi, Vietnam
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fc893b]" />
              <div>
                <p className="font-semibold text-white">Delhi Address</p>
                <p className="mt-0.5">
                  G-32, Block G, Lajpat Nagar II, Lajpat Nagar, New Delhi -
                  110024
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-white/15 pt-6 text-center text-xs text-white/75">
          Copyright © 2026 TravelCults | All Rights Reserved
        </div>
      </div>
    </footer>
  );
}
