"use client";

import React from "react";
import { CreditCard, ShieldCheck } from "lucide-react";
import { useUI } from "@/components/UIProvider";

export default function PayNowPage() {
  const { openEnquiry } = useUI();
  return (
    <div className="pt-16">
      <div className="bg-[#0017b5] py-12 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold">Pay Now</h1>
          <p className="mt-2 text-sm text-white/80">
            Secure payment options for confirmed TravelCults bookings.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-md">
          <CreditCard className="mx-auto h-12 w-12 text-[#0017b5]" />
          <h2 className="mt-3 text-xl font-bold">Request Payment Link</h2>
          <p className="mt-2 text-sm text-gray-600">
            Supported methods: UPI, Visa, Mastercard, AMEX, Apple Pay, Google
            Pay, and Bank Transfer.
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <ShieldCheck className="h-4 w-4" /> 256-bit SSL Encrypted Checkout
          </p>
          <div className="mt-6">
            <button
              onClick={() =>
                openEnquiry({
                  enquiryType: "payment",
                  referenceTitle: "Payment Link Request",
                })
              }
              className="rounded-full bg-[#fc893b] px-8 py-3 text-sm font-semibold text-white hover:bg-[#e57326]"
            >
              Request Official Payment Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
