"use client";

import React, { useEffect, useState } from "react";
import { Ship, Search, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Cruise } from "@/lib/types";
import { useUI } from "@/components/UIProvider";

export default function CruisePage() {
  const { openEnquiry } = useUI();
  const [cruises, setCruises] = useState<Cruise[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data } = await supabase.from("cruises").select("*").order("price_amount");
      setCruises(data || []);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = query.trim()
    ? cruises.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.route.toLowerCase().includes(query.toLowerCase())
      )
    : cruises;

  return (
    <div className="pt-16">
      <section className="bg-[#0017b5] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold">
            <Ship className="h-3.5 w-3.5 text-[#fc893b]" />
            Luxury Ocean &amp; River Cruises
          </span>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Sail Across Iconic Waters
          </h1>
          <div className="mx-auto mt-6 flex max-w-xl items-center rounded-full bg-white p-1.5 text-[#1a1a1a] shadow-lg">
            <Search className="ml-4 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Cruise Name.."
              className="flex-1 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <p className="text-center text-sm text-gray-500">Loading cruises...</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filtered.map((cruise) => (
              <div
                key={cruise.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md"
              >
                <img
                  src={cruise.image_url}
                  alt={cruise.name}
                  className="h-52 w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-xs font-semibold text-[#fc893b]">
                      {cruise.duration_label}
                    </span>
                    <h2 className="mt-1 text-lg font-bold text-[#1a1a1a]">
                      {cruise.name}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#0017b5]">
                      {cruise.route}
                    </p>
                    <p className="mt-2 text-xs text-gray-600">
                      {cruise.description}
                    </p>
                    <ul className="mt-3 space-y-1 text-[11px] text-gray-600">
                      {cruise.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t pt-4">
                    <span className="text-base font-bold text-[#1a1a1a]">
                      {cruise.price_display}
                    </span>
                    <button
                      onClick={() =>
                        openEnquiry({
                          enquiryType: "cruise",
                          referenceTitle: cruise.name,
                          destination: cruise.route,
                        })
                      }
                      className="rounded-full bg-[#0017b5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00118a]"
                    >
                      Enquiry Now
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
