"use client";

import React from "react";
import { Car, PlaneLanding, ShieldCheck } from "lucide-react";
import { useUI } from "@/components/UIProvider";

export default function TransfersPage() {
  const { openEnquiry } = useUI();

  return (
    <div className="pt-16">
      <div className="bg-[#0f4c5c] py-12 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Airport &amp; Intercity Transfers
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Private sedans, SUVs, and luxury coaches with verified drivers.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
        {[
          { icon: PlaneLanding, title: "Airport Pickup & Drop", desc: "Punctual meet-and-greet service with flight tracking." },
          { icon: Car, title: "Private Sightseeing Cabs", desc: "AC sedans, Innova Crysta, and Tempo Travellers." },
          { icon: ShieldCheck, title: "Verified Chauffeurs", desc: "Experienced hill & city drivers with 24/7 dispatch." },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl border p-6 shadow-xs">
              <Icon className="h-8 w-8 text-[#0f4c5c]" />
              <h2 className="mt-3 font-bold">{item.title}</h2>
              <p className="mt-1 text-xs text-gray-600">{item.desc}</p>
              <button
                onClick={() =>
                  openEnquiry({
                    enquiryType: "transfers",
                    referenceTitle: item.title,
                  })
                }
                className="mt-4 rounded-full bg-[#e07a5f] px-4 py-2 text-xs font-semibold text-white"
              >
                Book Transfer
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
