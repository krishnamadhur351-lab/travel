"use client";

import React, { useMemo, useState } from "react";
import { Plane, Search, Clock, ArrowRight, SlidersHorizontal } from "lucide-react";
import type { Flight } from "@/lib/types";
import { useUI } from "./UIProvider";

export function FlightsClient({
  flights,
  initialFrom,
  initialTo,
  initialCabin,
}: {
  flights: Flight[];
  initialFrom: string;
  initialTo: string;
  initialCabin: string;
}) {
  const { openEnquiry } = useUI();
  const [fromQuery, setFromQuery] = useState(initialFrom);
  const [toQuery, setToQuery] = useState(initialTo);
  const [cabinFilter, setCabinFilter] = useState(initialCabin);
  const [stopsFilter, setStopsFilter] = useState("");

  const clearAll = () => {
    setFromQuery("");
    setToQuery("");
    setCabinFilter("");
    setStopsFilter("");
  };

  const filtered = useMemo(() => {
    return flights.filter((f) => {
      if (fromQuery.trim()) {
        const q = fromQuery.toLowerCase();
        if (
          !f.origin.toLowerCase().includes(q) &&
          !f.origin_code.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      if (toQuery.trim()) {
        const q = toQuery.toLowerCase();
        if (
          !f.destination.toLowerCase().includes(q) &&
          !f.destination_code.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      if (cabinFilter && f.cabin_class.toLowerCase() !== cabinFilter.toLowerCase()) {
        return false;
      }
      if (stopsFilter === "nonstop" && !f.stops.toLowerCase().includes("non-stop")) {
        return false;
      }
      return true;
    });
  }, [flights, fromQuery, toQuery, cabinFilter, stopsFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar Filters */}
        <aside className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs lg:col-span-3 lg:self-start">
          <div className="flex items-center justify-between border-b pb-3">
            <span className="flex items-center gap-2 text-sm font-bold text-[#182226]">
              <SlidersHorizontal className="h-4 w-4 text-[#0f4c5c]" />
              Filter Flights
            </span>
            <button
              onClick={clearAll}
              className="text-xs font-semibold text-[#e07a5f] hover:underline"
            >
              Clear All
            </button>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                From City / Code
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={fromQuery}
                  onChange={(e) => setFromQuery(e.target.value)}
                  placeholder="e.g. Delhi, DEL, BOM"
                  className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-base sm:text-xs focus:border-[#0f4c5c] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                To Destination / Code
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  value={toQuery}
                  onChange={(e) => setToQuery(e.target.value)}
                  placeholder="e.g. Dubai, DXB, Bali"
                  className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-base sm:text-xs focus:border-[#0f4c5c] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-700">
                Cabin Class
              </label>
              <select
                value={cabinFilter}
                onChange={(e) => setCabinFilter(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-base sm:text-xs focus:border-[#0f4c5c] focus:outline-none"
              >
                <option value="">All Classes</option>
                <option value="Economy">Economy</option>
                <option value="Premium Economy">Premium Economy</option>
                <option value="Business">Business</option>
                <option value="First Class">First Class</option>
              </select>
            </div>

            <div>
              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-700">
                <input
                  type="checkbox"
                  checked={stopsFilter === "nonstop"}
                  onChange={(e) =>
                    setStopsFilter(e.target.checked ? "nonstop" : "")
                  }
                />
                Non-stop flights only
              </label>
            </div>
          </div>
        </aside>

        {/* Flight Cards */}
        <div className="space-y-4 lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-gray-600">
              Showing{" "}
              <span className="font-bold text-[#0f4c5c]">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "flight" : "flights"}
            </p>
            <button
              type="button"
              onClick={() =>
                openEnquiry({
                  enquiryType: "flight",
                  referenceTitle: "Custom Flight Quote",
                })
              }
              className="rounded-full bg-[#e07a5f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#c96449]"
            >
              Request Custom Flight Fare
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
              <p className="text-base font-semibold text-gray-700">
                No flights matched your filter — request a live fare quote!
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  onClick={clearAll}
                  className="rounded-full border border-[#0f4c5c] px-5 py-2 text-xs font-semibold text-[#0f4c5c]"
                >
                  Reset Filters
                </button>
                <button
                  onClick={() =>
                    openEnquiry({
                      enquiryType: "flight",
                      referenceTitle: `${fromQuery || "Any"} → ${toQuery || "Any"}`,
                      destination: toQuery || undefined,
                    })
                  }
                  className="rounded-full bg-[#e07a5f] px-5 py-2 text-xs font-semibold text-white"
                >
                  Get Live Fare Quote
                </button>
              </div>
            </div>
          ) : (
            filtered.map((flight) => (
              <div
                key={flight.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs transition hover:shadow-md sm:flex-row"
              >
                <img
                  src={flight.image_url}
                  alt={`${flight.origin} to ${flight.destination}`}
                  className="h-44 w-full shrink-0 object-cover sm:h-auto sm:w-52"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="rounded-full bg-[#0f4c5c]/10 px-3 py-0.5 text-[11px] font-bold text-[#0f4c5c]">
                        {flight.airline} · {flight.flight_number}
                      </span>
                      <span className="ml-2 rounded-full bg-[#faf7f2] px-2.5 py-0.5 text-[11px] font-semibold text-[#e07a5f]">
                        {flight.cabin_class}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-gray-500">
                      {flight.stops}
                    </span>
                  </div>

                  <div className="my-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xl font-bold text-[#182226]">
                        {flight.origin_code}
                      </p>
                      <p className="text-xs text-gray-500">{flight.origin}</p>
                      <p className="mt-0.5 text-xs font-semibold text-[#0f4c5c]">
                        {flight.departure_time}
                      </p>
                    </div>

                    <div className="flex flex-1 flex-col items-center">
                      <span className="flex items-center gap-1 text-[11px] text-gray-500">
                        <Clock className="h-3 w-3" /> {flight.duration}
                      </span>
                      <div className="my-1.5 flex w-full items-center gap-1">
                        <div className="h-px flex-1 bg-gray-300" />
                        <Plane className="h-4 w-4 text-[#e07a5f]" />
                        <div className="h-px flex-1 bg-gray-300" />
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-xl font-bold text-[#182226]">
                        {flight.destination_code}
                      </p>
                      <p className="text-xs text-gray-500">
                        {flight.destination}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#0f4c5c]">
                        {flight.arrival_time}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                    <div>
                      <span className="block text-[10px] uppercase text-gray-400">
                        Starting Fare
                      </span>
                      <span className="text-lg font-bold text-[#0f4c5c]">
                        {flight.price_display}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiry({
                          enquiryType: "flight",
                          referenceTitle: `${flight.airline} (${flight.origin_code} → ${flight.destination_code})`,
                          destination: flight.destination,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0f4c5c] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#e07a5f]"
                    >
                      Book Flight <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
