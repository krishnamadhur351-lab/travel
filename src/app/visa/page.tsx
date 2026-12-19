"use client";

import React, { useEffect, useState } from "react";
import { Search, Clock, CheckCircle2, Globe } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Visa } from "@/lib/types";
import { useUI } from "@/components/UIProvider";

export default function VisaPage() {
  const { openEnquiry } = useUI();
  const [visas, setVisas] = useState<Visa[]>([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data } = await supabase.from("visas").select("*").order("country");
      setVisas(data || []);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = selectedCountry
    ? visas.filter((v) =>
        v.country.toLowerCase().includes(selectedCountry.toLowerCase())
      )
    : visas;

  return (
    <div className="pt-16">
      <section className="bg-[#0017b5] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold">
            <Globe className="h-3.5 w-3.5 text-[#fc893b]" />
            Visas on Time for Indian Citizens
          </span>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Hassle-Free Visa Assistance
          </h1>
          <div className="mx-auto mt-6 flex max-w-xl items-center rounded-full bg-white p-1.5 text-[#1a1a1a] shadow-lg">
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="flex-1 bg-transparent px-4 py-2 text-sm focus:outline-none"
            >
              <option value="">Traveling to (All Countries)</option>
              {visas.map((v) => (
                <option key={v.id} value={v.country}>
                  {v.country}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {}}
              className="flex items-center gap-1.5 rounded-full bg-[#fc893b] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#e57326]"
            >
              <Search className="h-4 w-4" />
              Search
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <p className="text-center text-sm text-gray-500">Loading visas...</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {filtered.map((visa) => (
              <div
                key={visa.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md"
              >
                <img
                  src={visa.image_url}
                  alt={visa.country}
                  className="h-44 w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="text-lg font-bold text-[#1a1a1a]">
                      {visa.country}
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#0017b5]">
                      <Clock className="h-3.5 w-3.5" />
                      {visa.processing_time}
                    </p>
                    <p className="mt-2 text-xs text-gray-600">
                      {visa.description}
                    </p>
                    <ul className="mt-3 space-y-1 text-[11px] text-gray-600">
                      {visa.requirements.slice(0, 3).map((req, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t pt-4">
                    <span className="text-sm font-bold text-[#1a1a1a]">
                      {visa.price_display}
                    </span>
                    <button
                      onClick={() =>
                        openEnquiry({
                          enquiryType: "visa",
                          referenceTitle: `${visa.country} Visa`,
                          destination: visa.country,
                        })
                      }
                      className="rounded-full bg-[#0017b5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00118a]"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
