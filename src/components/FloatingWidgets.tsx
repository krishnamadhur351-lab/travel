"use client";

import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  Headphones,
} from "lucide-react";
import { useUI } from "./UIProvider";

export function FloatingWidgets() {
  const [collapsed, setCollapsed] = useState(false);
  const { openEnquiry } = useUI();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Left sticky social & contact bar */}
      <div className="fixed left-0 top-1/2 z-30 hidden -translate-y-1/2 items-center md:flex">
        {!collapsed && (
          <div className="flex flex-col gap-2.5 rounded-r-2xl bg-[#0017b5] px-2.5 py-3.5 text-white shadow-xl">
            <a
              href="tel:+919958336902"
              title="Call TravelCults"
              className="rounded-full p-1.5 transition hover:bg-white/15"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href="https://wa.me/919958336902"
              target="_blank"
              rel="noreferrer"
              title="WhatsApp"
              className="rounded-full p-1.5 transition hover:bg-white/15"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="text-center text-xs font-bold hover:text-[#fc893b]"
            >
              f
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-center text-xs font-bold hover:text-[#fc893b]"
            >
              IG
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="text-center text-xs font-bold hover:text-[#fc893b]"
            >
              YT
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="text-center text-xs font-bold hover:text-[#fc893b]"
            >
              X
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="text-center text-xs font-bold hover:text-[#fc893b]"
            >
              in
            </a>
          </div>
        )}
        <button
          onClick={() => setCollapsed((c) => !c)}
          aria-label="Toggle quick contact bar"
          className="flex h-8 w-5 items-center justify-center rounded-r-md bg-[#0017b5] text-white shadow-md hover:bg-[#00118a]"
        >
          {collapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Bottom-left orange quick enquiry widget */}
      <button
        onClick={() => openEnquiry({ enquiryType: "general" })}
        title="Quick Trip Enquiry"
        className="fixed bottom-5 left-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#fc893b] text-white shadow-lg transition hover:scale-105 hover:bg-[#e57326]"
      >
        <Headphones className="h-6 w-6" />
      </button>

      {/* Bottom-center scroll to top */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-5 left-1/2 z-30 hidden h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-[#0b1544] text-white shadow-lg transition hover:bg-[#0017b5] sm:flex"
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      {/* Bottom-right live chat pill */}
      <a
        href="https://wa.me/919958336902?text=Hi%20TravelCults%2C%20I%20would%20like%20to%20plan%20a%20trip!"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:bg-emerald-700"
      >
        <MessageCircle className="h-4 w-4" />
        We Are Here!
      </a>
    </>
  );
}
