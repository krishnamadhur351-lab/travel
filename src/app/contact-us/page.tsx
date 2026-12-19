"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ContactUsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [comments, setComments] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const supabase = createClient();
    await supabase.from("enquiries").insert({
      enquiry_type: "contact",
      name,
      email,
      phone,
      comments,
    });
    setSubmitting(false);
    setSent(true);
    setName("");
    setEmail("");
    setPhone("");
    setComments("");
  };

  return (
    <div className="pt-16">
      <div className="bg-[#0017b5] py-12 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold sm:text-4xl">Contact Us</h1>
          <p className="mt-2 text-sm text-white/80">
            Reach our New Delhi or Hanoi offices anytime.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#f7f3ee] p-6">
            <h2 className="font-bold text-[#0017b5]">Delhi Office</h2>
            <p className="mt-2 flex items-start gap-2 text-sm text-gray-700">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fc893b]" />
              G-32, Block G, Lajpat Nagar II, Lajpat Nagar, New Delhi - 110024
            </p>
          </div>
          <div className="rounded-2xl bg-[#f7f3ee] p-6">
            <h2 className="font-bold text-[#0017b5]">Vietnam Office</h2>
            <p className="mt-2 flex items-start gap-2 text-sm text-gray-700">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fc893b]" />
              12 P. Hàng Vai, Hàng Bo, Hoàn Kiem, Hà Noi, Vietnam
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 p-6">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Phone className="h-4 w-4 text-[#0017b5]" /> +91 9958336902
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
              <Mail className="h-4 w-4 text-[#0017b5]" /> info@travelcults.com
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
          {sent ? (
            <div className="py-12 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
              <h3 className="mt-2 text-lg font-bold">Message Sent!</h3>
              <p className="mt-1 text-xs text-gray-600">
                We will get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-bold text-[#1a1a1a]">
                Send Us a Message
              </h2>
              <input
                required
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
              <input
                required
                type="tel"
                placeholder="Phone *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
              <textarea
                rows={4}
                placeholder="How can we help you?"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#0017b5] py-3 text-sm font-semibold text-white hover:bg-[#00118a]"
              >
                {submitting ? "Sending..." : "Submit"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
