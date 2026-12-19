"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Plane,
  Globe,
  Compass,
  Ship,
  Briefcase,
  Building2,
  MessageSquarePlus,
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
} from "lucide-react";
import { useUI } from "./UIProvider";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { destinations, openEnquiry } = useUI();

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidHeader = !isHome || scrolled;

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          solidHeader
            ? "bg-white/95 text-[#1a1a1a] shadow-md backdrop-blur-md"
            : "bg-gradient-to-b from-black/65 to-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#0017b5] text-white shadow-sm">
              <MapPin className="h-5 w-5" />
              <Plane className="absolute -right-1 -top-1 h-3.5 w-3.5 text-[#fc893b]" />
            </span>
            <span
              className={`text-xl font-bold tracking-tight ${
                solidHeader ? "text-[#0017b5]" : "text-white"
              }`}
            >
              Travel<span className="text-[#fc893b]">Cults</span>
            </span>
          </Link>

          {/* Center-Left Primary Nav Links */}
          <nav className="hidden items-center gap-5 text-[13px] font-medium lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setDestDropdownOpen(true)}
              onMouseLeave={() => setDestDropdownOpen(false)}
            >
              <Link
                href="/destinations"
                className="flex items-center gap-1.5 py-2 transition hover:text-[#fc893b]"
              >
                <Compass className="h-4 w-4 text-[#fc893b]" />
                Destinations
                <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              {destDropdownOpen && (
                <div className="absolute left-0 top-full w-56 rounded-xl border border-gray-100 bg-white p-2 text-[#1a1a1a] shadow-xl">
                  <Link
                    href="/destinations"
                    className="block rounded-lg px-3 py-2 text-xs font-semibold text-[#0017b5] hover:bg-[#f7f3ee]"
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
                        className="block rounded-lg px-3 py-1.5 text-xs hover:bg-[#f7f3ee] hover:text-[#0017b5]"
                      >
                        {d.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/visa"
              className="flex items-center gap-1.5 transition hover:text-[#fc893b]"
            >
              <Globe className="h-4 w-4 text-[#fc893b]" />
              Visa
            </Link>

            <Link
              href="/packages?theme=Upcoming%20Trips"
              className="flex items-center gap-1.5 transition hover:text-[#fc893b]"
            >
              <Plane className="h-4 w-4 text-[#fc893b]" />
              Upcoming Trips
            </Link>

            <Link
              href="/cruise"
              className="flex items-center gap-1.5 transition hover:text-[#fc893b]"
            >
              <Ship className="h-4 w-4 text-[#fc893b]" />
              Cruise
            </Link>

            <Link
              href="/packages"
              className="flex items-center gap-1.5 transition hover:text-[#fc893b]"
            >
              <Briefcase className="h-4 w-4 text-[#fc893b]" />
              Packages
            </Link>

            <Link
              href="/hotels"
              className="flex items-center gap-1.5 transition hover:text-[#fc893b]"
            >
              <Building2 className="h-4 w-4 text-[#fc893b]" />
              Hotels
            </Link>

            <button
              type="button"
              onClick={() => openEnquiry({ enquiryType: "general" })}
              className="flex items-center gap-1.5 transition hover:text-[#fc893b]"
            >
              <MessageSquarePlus className="h-4 w-4 text-[#fc893b]" />
              Enquiry
            </button>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+919958336902"
              className={`hidden items-center gap-1.5 text-xs font-semibold sm:flex ${
                solidHeader ? "text-[#0017b5]" : "text-white"
              }`}
            >
              <Phone className="h-3.5 w-3.5 text-[#fc893b]" />
              +91-9958336902
            </a>

            <Link
              href="/admin"
              title="Backend Access Portal"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#fc893b]/50 text-[#fc893b] transition hover:bg-[#fc893b] hover:text-white"
            >
              <User className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Important Links Menu"
              className={`rounded-lg p-1.5 transition ${
                solidHeader
                  ? "text-[#0017b5] hover:bg-gray-100"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Offcanvas Right Drawer (#0017b5 Important Links) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="flex h-full w-80 max-w-full flex-col justify-between bg-[#0017b5] p-6 text-white shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/20 pb-4">
                <h2 className="text-lg font-bold">Important Links</h2>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close drawer"
                  className="rounded-full p-1 text-white/80 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile primary links */}
              <div className="mt-4 space-y-1 border-b border-white/20 pb-4 lg:hidden">
                {[
                  { href: "/destinations", label: "Destinations" },
                  { href: "/visa", label: "Visa" },
                  { href: "/packages?theme=Upcoming%20Trips", label: "Upcoming Trips" },
                  { href: "/cruise", label: "Cruise" },
                  { href: "/packages", label: "Packages" },
                  { href: "/hotels", label: "Hotels" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDrawerOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10"
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    openEnquiry({ enquiryType: "general" });
                  }}
                  className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-[#fc893b] hover:bg-white/10"
                >
                  Enquiry Form
                </button>
              </div>

              <ul className="mt-4 space-y-1.5 text-sm">
                {[
                  { href: "/transfers", label: "Transfers", icon: Car },
                  { href: "/gallery", label: "Gallery", icon: ImageIcon },
                  { href: "/about-us", label: "About Us", icon: Info },
                  { href: "/contact-us", label: "Contact Us", icon: Mail },
                  { href: "/blogs", label: "Blogs", icon: BookOpen },
                  {
                    href: "/refund-cancellation",
                    label: "Refund and Cancellation",
                    icon: RotateCcw,
                  },
                  { href: "/pay-now", label: "Pay Now", icon: CreditCard },
                  { href: "/admin", label: "Admin Portal", icon: User },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition hover:bg-white/10"
                      >
                        <Icon className="h-4 w-4 text-[#fc893b]" />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="border-t border-white/20 pt-4">
              <p className="mb-3 text-xs text-white/70">Follow TravelCults</p>
              <div className="flex gap-3">
                {["FB", "IG", "IN", "G"].map((social) => (
                  <a
                    key={social}
                    href="#footer"
                    onClick={() => setDrawerOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold text-[#0017b5] transition hover:bg-[#fc893b] hover:text-white"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
