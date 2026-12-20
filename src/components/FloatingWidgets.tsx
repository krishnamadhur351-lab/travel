"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  ArrowUp,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useUI } from "./UIProvider";

function FacebookSvg() {
  return (
    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.5v8h3z" />
    </svg>
  );
}

function InstagramSvg() {
  return (
    <svg className="h-4 w-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function YoutubeSvg() {
  return (
    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23 7s-.2-1.7-.9-2.4c-.9-.9-1.9-.9-2.4-1C16.4 3.3 12 3.3 12 3.3s-4.4 0-7.7.3c-.5.1-1.5.1-2.4 1C1.2 5.3 1 7 1 7S.8 8.9.8 10.8v1.8C.8 14.5 1 16.4 1 16.4s.2 1.7.9 2.4c.9.9 2.1.9 2.6 1 1.9.2 7.5.3 7.5.3s4.4 0 7.7-.3c.5-.1 1.5-.1 2.4-1 .7-.7.9-2.4.9-2.4s.2-1.9.2-3.8v-1.8C23.2 8.9 23 7 23 7zM9.7 15.1V8.6l6.1 3.3-6.1 3.2z" />
    </svg>
  );
}

function LinkedinSvg() {
  return (
    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.94V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

export function FloatingWidgets() {
  const { openEnquiry, siteSettings } = useUI();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialItems = [
    {
      label: "WhatsApp",
      href: siteSettings.whatsapp_url || "https://wa.me/918800637890",
      icon: <MessageCircle className="h-4 w-4" />,
    },
    {
      label: "Facebook",
      href: siteSettings.facebook_url,
      icon: <FacebookSvg />,
    },
    {
      label: "Instagram",
      href: siteSettings.instagram_url,
      icon: <InstagramSvg />,
    },
    {
      label: "YouTube",
      href: siteSettings.youtube_url,
      icon: <YoutubeSvg />,
    },
    {
      label: "X",
      href: siteSettings.x_url,
      icon: <span className="text-xs font-extrabold leading-none">𝕏</span>,
    },
    {
      label: "LinkedIn",
      href: siteSettings.linkedin_url,
      icon: <LinkedinSvg />,
    },
  ].filter((s) => s.href && s.href.trim().length > 0);

  return (
    <>
      {/* Left-edge Sticky Social & Call Sidebar (Mobile + Desktop) */}
      <div className="fixed left-0 top-1/2 z-30 flex -translate-y-1/2 items-center">
        {!sidebarCollapsed && (
          <div className="flex flex-col items-center gap-1 rounded-r-2xl bg-[#0f4c5c] px-1.5 py-2.5 text-white shadow-xl sm:gap-1.5 sm:px-2 sm:py-3">
            {/* Call button -> redirects to Contact Us page */}
            <Link
              href="/contact-us"
              title="Call / Contact Us"
              aria-label="Contact Us"
              className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-[#e07a5f] sm:h-9 sm:w-9"
            >
              <Phone className="h-4 w-4" />
            </Link>

            {socialItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                title={item.label}
                aria-label={item.label}
                className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-white/15 sm:h-9 sm:w-9"
              >
                {item.icon}
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setSidebarCollapsed((c) => !c)}
          aria-label={
            sidebarCollapsed ? "Show social sidebar" : "Hide social sidebar"
          }
          className="flex h-8 w-5 items-center justify-center rounded-r-lg bg-[#0f4c5c]/90 text-white shadow-md transition hover:bg-[#e07a5f]"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Bottom-left Quick Flight/Trip Enquiry */}
      <button
        onClick={() => openEnquiry({ enquiryType: "flight" })}
        title="Quick Flight Enquiry"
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
          href={
            siteSettings.whatsapp_url ||
            "https://wa.me/918800637890?text=Hi%20TRAVELO%2C%20I%20would%20like%20to%20book%20a%20flight!"
          }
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
