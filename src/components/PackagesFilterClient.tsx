"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Plane,
  Building2,
  Utensils,
  Car,
  ArrowRight,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import type { TravelPackage, ThemeItem } from "@/lib/types";

const BUDGET_RANGES = [
  { id: "lt10", label: "Below ₹ 10,000", min: 0, max: 10000 },
  { id: "10to25", label: "₹ 10,000 - ₹ 25,000", min: 10000, max: 25000 },
  { id: "25to50", label: "₹ 25,000 - ₹ 50,000", min: 25000, max: 50000 },
  { id: "50to100", label: "₹ 50,000 - ₹ 1,00,000", min: 50000, max: 100000 },
  { id: "gt100", label: "Above ₹ 1,00,000", min: 100000, max: Infinity },
];

const DURATION_RANGES = [
  { id: "0-3", label: "0 - 3 Days", min: 0, max: 3 },
  { id: "4-5", label: "4 - 5 Days", min: 4, max: 5 },
  { id: "6-10", label: "6 - 10 Days", min: 6, max: 10 },
];

export function PackagesFilterClient({
  packages,
  themes,
  initialDestination,
  initialTheme,
}: {
  packages: TravelPackage[];
  themes: ThemeItem[];
  initialDestination: string;
  initialTheme: string;
}) {
  const [query, setQuery] = useState(initialDestination);
  const [selectedTheme, setSelectedTheme] = useState(initialTheme);
  const [selectedBudget, setSelectedBudget] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");

  const clearAll = () => {
    setQuery("");
    setSelectedTheme("");
    setSelectedBudget("");
    setSelectedDuration("");
  };

  const filtered = useMemo(() => {
    return packages.filter((pkg) => {
      if (query.trim()) {
        const q = query.toLowerCase();
        const match =
          pkg.title.toLowerCase().includes(q) ||
          pkg.location_label.toLowerCase().includes(q) ||
          pkg.theme_name.toLowerCase().includes(q);
        if (!match) return false;
      }

      if (selectedTheme) {
        if (selectedTheme.toLowerCase() === "upcoming trips") {
          if (!pkg.is_upcoming && pkg.theme_name.toLowerCase() !== "upcoming trips") {
            return false;
          }
        } else if (
          pkg.theme_name.toLowerCase() !== selectedTheme.toLowerCase()
        ) {
          return false;
        }
      }

      if (selectedBudget) {
        const range = BUDGET_RANGES.find((b) => b.id === selectedBudget);
        if (range && pkg.price_amount != null) {
          if (pkg.price_amount < range.min || pkg.price_amount > range.max) {
            return false;
          }
        }
      }

      if (selectedDuration) {
        const dur = DURATION_RANGES.find((d) => d.id === selectedDuration);
        if (dur) {
          if (pkg.duration_days < dur.min || pkg.duration_days > dur.max) {
            return false;
          }
        }
      }

      return true;
    });
  }, [packages, query, selectedTheme, selectedBudget, selectedDuration]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar Filters */}
        <aside className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs lg:col-span-3 lg:self-start">
          <div className="flex items-center justify-between border-b pb-3">
            <span className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a]">
              <SlidersHorizontal className="h-4 w-4 text-[#0f4c5c]" />
              Filters
            </span>
            <button
              onClick={clearAll}
              className="text-xs font-semibold text-[#e07a5f] hover:underline"
            >
              Clear All
            </button>
          </div>

          {/* Search */}
          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-gray-700">
              Destination / Keyword
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Kashmir, Bali..."
                className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-xs focus:border-[#0f4c5c] focus:outline-none"
              />
            </div>
          </div>

          {/* Theme */}
          <div className="mt-5 border-t pt-4">
            <label className="mb-2 block text-xs font-semibold text-gray-700">
              Theme
            </label>
            <select
              value={selectedTheme}
              onChange={(e) => setSelectedTheme(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-xs focus:border-[#0f4c5c] focus:outline-none"
            >
              <option value="">All Themes</option>
              <option value="Upcoming Trips">Upcoming Trips</option>
              {themes.map((t) => (
                <option key={t.id} value={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div className="mt-5 border-t pt-4">
            <p className="mb-2 text-xs font-semibold text-gray-700">
              Budget Per Person
            </p>
            <div className="space-y-2">
              {BUDGET_RANGES.map((b) => (
                <label
                  key={b.id}
                  className="flex cursor-pointer items-center gap-2 text-xs text-gray-600"
                >
                  <input
                    type="radio"
                    name="budget"
                    checked={selectedBudget === b.id}
                    onChange={() => setSelectedBudget(b.id)}
                  />
                  {b.label}
                </label>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div className="mt-5 border-t pt-4">
            <p className="mb-2 text-xs font-semibold text-gray-700">
              Durations
            </p>
            <div className="space-y-2">
              {DURATION_RANGES.map((d) => (
                <label
                  key={d.id}
                  className="flex cursor-pointer items-center gap-2 text-xs text-gray-600"
                >
                  <input
                    type="radio"
                    name="duration"
                    checked={selectedDuration === d.id}
                    onChange={() => setSelectedDuration(d.id)}
                  />
                  {d.label}
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="lg:col-span-9">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing <span className="font-bold text-[#0f4c5c]">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "package" : "packages"}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-12 text-center">
              <p className="text-base font-semibold text-gray-700">
                No matching packages found.
              </p>
              <button
                onClick={clearAll}
                className="mt-4 rounded-full bg-[#0f4c5c] px-6 py-2 text-xs font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filtered.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={pkg.image_url}
                      alt={pkg.title}
                      className="h-full w-full object-cover"
                    />
                    {pkg.badge_text && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#0f4c5c] px-3 py-1 text-[11px] font-semibold text-white">
                        {pkg.badge_text}
                      </span>
                    )}
                  </div>

                  <div className="relative mx-4 -mt-5 flex items-center justify-between rounded-xl bg-white px-4 py-2.5 shadow-md">
                    <span className="text-xs font-semibold text-[#0f4c5c]">
                      {pkg.duration_nights} Nights / {pkg.duration_days} Days
                    </span>
                    <div className="flex items-center gap-2 text-gray-500">
                      {pkg.includes_flight && <Plane className="h-3.5 w-3.5" />}
                      {pkg.includes_hotel && <Building2 className="h-3.5 w-3.5" />}
                      {pkg.includes_meals && <Utensils className="h-3.5 w-3.5" />}
                      {pkg.includes_transfer && <Car className="h-3.5 w-3.5" />}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-[#e07a5f]">
                        {pkg.theme_name}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-[#1a1a1a]">
                        {pkg.title}
                      </h3>
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
                        <MapPin className="h-3.5 w-3.5 text-[#e07a5f]" />
                        {pkg.location_label}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <span className="block text-[10px] uppercase text-gray-400">
                          Price
                        </span>
                        <span className="text-sm font-bold text-[#1a1a1a]">
                          {pkg.price_display}
                        </span>
                      </div>
                      <Link
                        href={`/packages/${pkg.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#0f4c5c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0a3642]"
                      >
                        Explore <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
