import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function DestinationsPage() {
  const supabase = await createClient();
  const { data: destinations } = await supabase
    .from("destinations")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <div className="pt-16">
      <div className="bg-[#0017b5] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Explore All Destinations
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Handpicked domestic and international destinations with curated
            activities and packages.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {(destinations || []).map((dest) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.slug}`}
              className="group relative h-80 overflow-hidden rounded-2xl shadow-md"
            >
              <img
                src={dest.image_url}
                alt={dest.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#fc893b]">
                  {dest.country}
                </span>
                <h2 className="mt-0.5 text-xl font-bold">{dest.name}</h2>
                <p className="text-xs text-white/80">
                  {dest.activities_count} Activities
                </p>
                <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/20 px-4 py-1.5 text-xs font-medium backdrop-blur-xs transition group-hover:bg-[#0017b5]">
                  Explore <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
