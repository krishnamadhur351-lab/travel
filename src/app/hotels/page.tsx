"use client";

import React, { useEffect, useState } from "react";
import { Building2, MapPin, Search, Star } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Hotel } from "@/lib/types";
import { useUI } from "@/components/UIProvider";

export default function HotelsPage() {
  const { openEnquiry } = useUI();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [query, setQuery] = useState("");
  const [guests, setGuests] = useState("2 Travellers, 1 Room");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data } = await supabase.from("hotels").select("*").order("name");
      setHotels(data || []);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = query.trim()
    ? hotels.filter(
        (h) =>
          h.name.toLowerCase().includes(query.toLowerCase()) ||
          h.location.toLowerCase().includes(query.toLowerCase())
      )
    : hotels;

  const domestic = filtered.filter((h) => h.category === "domestic");
  const international = filtered.filter((h) => h.category === "international");

  const renderGrid = (items: Hotel[]) => (
    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
      {items.map((hotel) => (
        <div
          key={hotel.id}
          className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md"
        >
          <img
            src={hotel.image_url}
            alt={hotel.name}
            className="h-52 w-full object-cover"
          />
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: hotel.star_rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-[#e07a5f] text-[#e07a5f]"
                  />
                ))}
              </div>
              <h3 className="mt-1.5 text-lg font-bold text-[#1a1a1a]">
                {hotel.name}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                <MapPin className="h-3.5 w-3.5 text-[#0f4c5c]" />
                {hotel.location}
              </p>
              <p className="mt-2 text-xs text-gray-600">{hotel.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {hotel.amenities.map((a) => (
                  <span
                    key={a}
                    className="rounded-full bg-[#faf7f2] px-2.5 py-0.5 text-[10px] font-medium text-gray-700"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t pt-4">
              <span className="text-sm font-bold text-[#1a1a1a]">
                {hotel.price_display}
              </span>
              <button
                onClick={() =>
                  openEnquiry({
                    enquiryType: "hotel",
                    referenceTitle: `${hotel.name} (${guests})`,
                    destination: hotel.location,
                  })
                }
                className="rounded-full bg-[#0f4c5c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0a3642]"
              >
                Hotel Enquiry Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="pt-16">
      <section className="bg-[#0f4c5c] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold">
            <Building2 className="h-3.5 w-3.5 text-[#e07a5f]" />
            Handpicked Luxury &amp; Boutique Stays
          </span>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Domestic &amp; International Hotels
          </h1>
          <div className="mx-auto mt-6 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 text-[#1a1a1a] shadow-lg sm:flex-row sm:rounded-full">
            <div className="flex flex-1 items-center gap-2 px-3">
              <Search className="h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="City or hotel name..."
                className="w-full py-1.5 text-sm focus:outline-none"
              />
            </div>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="rounded-full bg-gray-100 px-3 py-2 text-xs font-medium focus:outline-none"
            >
              <option>1 Traveller, 1 Room</option>
              <option>2 Travellers, 1 Room</option>
              <option>4 Travellers, 2 Rooms</option>
            </select>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <p className="text-center text-sm text-gray-500">Loading hotels...</p>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-[#1a1a1a]">
              Domestic Hotels
            </h2>
            {renderGrid(domestic)}

            <h2 className="mt-14 text-2xl font-bold text-[#1a1a1a]">
              International Hotels
            </h2>
            {renderGrid(international)}
          </>
        )}
      </section>
    </div>
  );
}
