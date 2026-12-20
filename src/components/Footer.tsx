"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  MapPin,
  CheckCircle2,
  Compass,
  MessageCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useUI } from "./UIProvider";

export function Footer() {
  const { siteSettings } = useUI();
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
    <footer id="footer" className="bg-[#0a2e38] pb-20 text-white sm:pb-6">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f4c5c]">
                <Compass className="h-5 w-5 text-[#f4a261]" />
              </span>
              <span className="font-display text-2xl font-bold tracking-wider">
                TRAVEL<span className="text-[#e07a5f]">O</span>
              </span>
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-white/75">
              Handcrafted holidays, luxury ocean cruises, curated boutique
              hotels, and express visa assistance—backed by 24/7 concierge
              support.
            </p>

            {subscribed ? (
              <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Subscribed! Watch your inbox for curated travel deals.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex max-w-md overflow-hidden rounded-full bg-white p-1"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email for exclusive deals..."
                  className="w-full px-4 py-2 text-xs text-[#182226] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="shrink-0 rounded-full bg-[#e07a5f] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#c96449]"
                >
                  {loading ? "..." : "Subscribe"}
                </button>
              </form>
            )}
            {err && <p className="mt-1 text-xs text-red-300">{err}</p>}
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f4a261]">
              Explore
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-white/80">
              <li>
                <Link href="/destinations" className="hover:text-[#e07a5f]">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/flights" className="hover:text-[#e07a5f]">
                  Flights
                </Link>
              </li>
              <li>
                <Link href="/visa" className="hover:text-[#e07a5f]">
                  Visa Assistance
                </Link>
              </li>
              <li>
                <Link href="/cruise" className="hover:text-[#e07a5f]">
                  Luxury Cruises
                </Link>
              </li>
              <li>
                <Link href="/hotels" className="hover:text-[#e07a5f]">
                  Hotels &amp; Resorts
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#f4a261]">
              Support &amp; Account
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-white/80">
              <li>
                <Link href="/about-us" className="hover:text-[#e07a5f]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-[#e07a5f]">
                  Travel Journal
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#e07a5f]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-cancellation"
                  className="hover:text-[#e07a5f]"
                >
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#e07a5f]">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-[#e07a5f]">
                  Create Account
                </Link>
              </li>
            </ul>
            <a
              href="tel:+918800637890"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#f4a261] hover:underline"
            >
              <Phone className="h-4 w-4" />
              +91 8800637890
            </a>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: "WhatsApp", href: siteSettings.whatsapp_url, icon: <MessageCircle className="h-4 w-4" /> },
                { label: "Facebook", href: siteSettings.facebook_url, icon: <span className="text-xs font-bold">f</span> },
                { label: "Instagram", href: siteSettings.instagram_url, icon: <span className="text-[10px] font-bold">IG</span> },
                { label: "YouTube", href: siteSettings.youtube_url, icon: <span className="text-[10px] font-bold">YT</span> },
                { label: "X", href: siteSettings.x_url, icon: <span className="text-xs font-bold">𝕏</span> },
                { label: "LinkedIn", href: siteSettings.linkedin_url, icon: <span className="text-[10px] font-bold">in</span> },
              ]
                .filter((s) => s.href)
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#e07a5f]"
                  >
                    {s.icon}
                  </a>
                ))}
            </div>
          </div>
        </div>

        {/* Offices */}
        <div className="mt-10 border-t border-white/10 pt-8 text-xs text-white/75">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e07a5f]" />
            <div>
              <p className="font-semibold text-white">Office Locations</p>
              <p>Upcoming — New TRAVELO studio locations launching soon.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60">
          <p>Copyright © 2026 TRAVELO | All Rights Reserved</p>
          <div className="flex flex-wrap gap-1.5">
            {["VISA", "Mastercard", "AMEX", "G Pay", "Apple Pay"].map((b) => (
              <span
                key={b}
                className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/85"
              >
                {b}
              </span>
            ))}
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: "WhatsApp", href: siteSettings.whatsapp_url, icon: <MessageCircle className="h-4 w-4" /> },
                { label: "Facebook", href: siteSettings.facebook_url, icon: <span className="text-xs font-bold">f</span> },
                { label: "Instagram", href: siteSettings.instagram_url, icon: <span className="text-[10px] font-bold">IG</span> },
                { label: "YouTube", href: siteSettings.youtube_url, icon: <span className="text-[10px] font-bold">YT</span> },
                { label: "X", href: siteSettings.x_url, icon: <span className="text-xs font-bold">𝕏</span> },
                { label: "LinkedIn", href: siteSettings.linkedin_url, icon: <span className="text-[10px] font-bold">in</span> },
              ]
                .filter((s) => s.href)
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#e07a5f]"
                  >
                    {s.icon}
                  </a>
                ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
