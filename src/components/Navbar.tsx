"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Globe,
  Plane,
  Ship,
  Briefcase,
  Building2,
  Phone,
  User,
  Menu,
  X,
  ChevronDown,
  Car,
  Image as ImageIcon,
  Info,
  Mail,
  BookOpen,
  RotateCcw,
  CreditCard,
  Sparkles,
  LogIn,
} from "lucide-react";
import { useUI } from "./UIProvider";
import { createClient } from "@/lib/supabase/client";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { destinations, openEnquiry } = useUI();

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      setUserEmail(data.user?.email ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const solidHeader = !isHome || scrolled;

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          solidHeader
            ? "border-b border-gray-100 bg-white/95 text-[#182226] shadow-xs backdrop-blur-md"
            : "bg-gradient-to-b from-[#0a2e38]/75 to-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f4c5c] text-white shadow-sm">
              <Compass className="h-5 w-5 text-[#f4a261]" />
            </span>
            <span
              className={`font-display text-xl font-bold tracking-wider ${
                solidHeader ? "text-[#0f4c5c]" : "text-white"
              }`}
            >
              TRAVEL<span className="text-[#e07a5f]">O</span>
            </span>
          </Link>

          {/* Primary Nav */}
          <nav className="hidden items-center gap-5 text-[13px] font-medium lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setDestDropdownOpen(true)}
              onMouseLeave={() => setDestDropdownOpen(false)}
            >
              <Link
                href="/destinations"
                className="flex items-center gap-1 py-2 transition hover:text-[#e07a5f]"
              >
                Destinations
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              {destDropdownOpen && (
                <div className="animate-modal-in absolute left-0 top-full w-56 rounded-2xl border border-gray-100 bg-white p-2 text-[#182226] shadow-xl">
                  <Link
                    href="/destinations"
                    className="block rounded-xl px-3 py-2 text-xs font-semibold text-[#0f4c5c] hover:bg-[#faf7f2]"
                  >
                    All Destinations
                  </Link>
                  <div className="my-1 border-t border-gray-100" />
                  <div className="max-h-64 overflow-y-auto">
                    {destinations.map((d) => (
                      <Link
                        key={d.id}
                        href={`/destinations/${d.slug}`}
                        onClick={() => setDestDropdownOpen(false)}
                        className="block rounded-xl px-3 py-1.5 text-xs hover:bg-[#faf7f2] hover:text-[#0f4c5c]"
                      >
                        {d.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/packages" className="transition hover:text-[#e07a5f]">
              Packages
            </Link>
            <Link
              href="/packages?theme=Upcoming%20Trips"
              className="transition hover:text-[#e07a5f]"
            >
              Upcoming Trips
            </Link>
            <Link href="/visa" className="transition hover:text-[#e07a5f]">
              Visa
            </Link>
            <Link href="/cruise" className="transition hover:text-[#e07a5f]">
              Cruise
            </Link>
            <Link href="/hotels" className="transition hover:text-[#e07a5f]">
              Hotels
            </Link>
            <Link href="/blogs" className="transition hover:text-[#e07a5f]">
              Journal
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href="tel:+918800637890"
              className={`hidden items-center gap-1.5 text-xs font-semibold xl:flex ${
                solidHeader ? "text-[#0f4c5c]" : "text-white"
              }`}
            >
              <Phone className="h-3.5 w-3.5 text-[#e07a5f]" />
              +91-8800637890
            </a>

            <button
              type="button"
              onClick={() => openEnquiry({ enquiryType: "general" })}
              className="hidden items-center gap-1.5 rounded-full bg-[#e07a5f] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#c96449] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Plan a Trip
            </button>

            {userEmail ? (
              <Link
                href="/account"
                title={userEmail}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  solidHeader
                    ? "border-[#0f4c5c]/30 text-[#0f4c5c] hover:bg-[#0f4c5c] hover:text-white"
                    : "border-white/30 text-white hover:bg-white hover:text-[#0f4c5c]"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Account</span>
              </Link>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  href="/login"
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    solidHeader
                      ? "border-[#0f4c5c]/30 text-[#0f4c5c] hover:bg-[#0f4c5c] hover:text-white"
                      : "border-white/30 text-white hover:bg-white hover:text-[#0f4c5c]"
                  }`}
                >
                  <LogIn className="h-3.5 w-3.5" />
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="hidden rounded-full bg-[#0f4c5c] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0a3642] sm:inline-block"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Navigation Menu"
              className={`rounded-lg p-1.5 transition ${
                solidHeader
                  ? "text-[#0f4c5c] hover:bg-gray-100"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Drawer */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-drawer-in flex h-full w-80 max-w-[88vw] flex-col justify-between overflow-y-auto bg-[#0a2e38] p-5 text-white shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <span className="font-display text-xl font-bold tracking-wider">
                  TRAVEL<span className="text-[#e07a5f]">O</span>
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="rounded-full p-1 text-white/80 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-1 border-b border-white/15 pb-4 lg:hidden">
                {[
                  { href: "/destinations", label: "Destinations", icon: Compass },
                  { href: "/packages", label: "Packages", icon: Briefcase },
                  { href: "/packages?theme=Upcoming%20Trips", label: "Upcoming Trips", icon: Plane },
                  { href: "/visa", label: "Visa", icon: Globe },
                  { href: "/cruise", label: "Cruise", icon: Ship },
                  { href: "/hotels", label: "Hotels", icon: Building2 },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium hover:bg-white/10"
                    >
                      <Icon className="h-4 w-4 text-[#e07a5f]" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <ul className="mt-4 space-y-1 text-sm">
                {[
                  { href: "/transfers", label: "Airport Transfers", icon: Car },
                  { href: "/gallery", label: "Photo Gallery", icon: ImageIcon },
                  { href: "/about-us", label: "About Us", icon: Info },
                  { href: "/contact-us", label: "Contact Us", icon: Mail },
                  { href: "/blogs", label: "Travel Journal", icon: BookOpen },
                  {
                    href: "/refund-cancellation",
                    label: "Refund & Cancellation",
                    icon: RotateCcw,
                  },
                  { href: "/pay-now", label: "Pay Now", icon: CreditCard },
                  ...(userEmail
                    ? [{ href: "/account", label: "My Account", icon: User }]
                    : [
                        { href: "/login", label: "Sign In", icon: LogIn },
                        { href: "/signup", label: "Create Account", icon: User },
                      ]),
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white/10"
                      >
                        <Icon className="h-4 w-4 text-[#f4a261]" />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                openEnquiry({ enquiryType: "general" });
              }}
              className="mt-4 w-full shrink-0 rounded-full bg-[#e07a5f] py-3 text-xs font-bold text-white hover:bg-[#c96449]"
            >
              Request Custom Itinerary
            </button>
          </div>
        </div>
      )}
    </>
  );
}
