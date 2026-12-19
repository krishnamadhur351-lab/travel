"use client";

import React from "react";
import { MessageCircle, ArrowUp, Sparkles } from "lucide-react";
import { useUI } from "./UIProvider";

export function FloatingWidgets() {
  const { openEnquiry } = useUI();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Bottom-left Quick Trip Planner */}
      <button
        onClick={() => openEnquiry({ enquiryType: "general" })}
        title="Plan a Custom Trip"
        className="fixed bottom-4 left-4 z-30 flex items-center gap-2 rounded-full bg-[#0f4c5c] p-3 text-xs font-semibold text-white shadow-lg transition hover:bg-[#0a3642] sm:px-4 sm:py-2.5"
      >
        <Sparkles className="h-4 w-4 text-[#f4a261]" />
        <span className="hidden sm:inline">Quick Enquiry</span>
      </button>

      {/* Bottom-right WhatsApp Concierge + Scroll Up */}
      <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2">
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="hidden h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#0f4c5c] shadow-md transition hover:bg-[#0f4c5c] hover:text-white sm:flex"
        >
          <ArrowUp className="h-4 w-4" />
        </button>

        <a
          href="https://wa.me/918800637890?text=Hi%20TRAVELO%2C%20I%20would%20like%20to%20plan%20a%20trip!"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 rounded-full bg-[#e07a5f] px-3.5 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:bg-[#c96449] sm:px-4"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Chat</span>
          <span className="hidden sm:inline">with Us</span>
        </a>
      </div>
    </>
  );
}
