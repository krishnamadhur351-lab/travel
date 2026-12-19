import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Clock, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { DestinationRequestForm } from "@/components/DestinationRequestForm";
import type { DestinationActivity } from "@/lib/types";

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: dest } = await supabase
    .from("destinations")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!dest) {
    notFound();
  }

  const { data: packages } = await supabase
    .from("packages")
    .select("*")
    .eq("destination_id", dest.id);

  const activities: DestinationActivity[] = Array.isArray(dest.activities)
    ? dest.activities
    : [];

  return (
    <div className="pt-16">
      {/* Dark-overlay hero with floating right request card */}
      <section className="relative bg-slate-900 py-14 text-white">
        <img
          src={dest.image_url}
          alt={dest.name}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              <span className="inline-block rounded-full bg-[#e07a5f] px-4 py-1 text-xs font-bold">
                {activities.length || dest.activities_count} Activities
              </span>
              <span className="inline-block rounded-full bg-white/20 px-4 py-1 text-xs font-bold backdrop-blur-xs">
                {packages?.length || 0}{" "}
                {packages?.length === 1 ? "Package" : "Packages"}
              </span>
            </div>
            <h1 className="font-display mt-3 text-4xl font-bold sm:text-5xl">
              Explore {dest.name}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-white/90 sm:text-base">
              {dest.tagline || dest.description}
            </p>
          </div>
          <div className="lg:col-span-5">
            <DestinationRequestForm destinationName={dest.name} />
          </div>
        </div>
      </section>

      {/* Overview, Activities & Matching Packages */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-[#1a1a1a]">
          About {dest.name}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600">
          {dest.description}
        </p>

        {/* Activities Section */}
        {activities.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#e07a5f]" />
              <h3 className="font-display text-2xl font-bold text-[#1a1a1a]">
                Top Activities in {dest.name}
              </h3>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {activities.map((act) => (
                <div
                  key={act.title}
                  className="flex flex-col justify-between rounded-2xl border border-gray-200/80 bg-[#faf7f2] p-5 shadow-xs"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0f4c5c]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#0f4c5c]">
                      <Clock className="h-3 w-3" />
                      {act.duration}
                    </span>
                    <h4 className="mt-2.5 text-sm font-bold text-[#182226]">
                      {act.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                      {act.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Packages Section */}
        <h3 className="font-display mt-14 text-2xl font-bold text-[#1a1a1a]">
          Packages in {dest.name}
        </h3>
        {packages && packages.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={pkg.image_url}
                  alt={pkg.title}
                  className="h-48 w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-xs font-semibold text-[#0f4c5c]">
                      {pkg.duration_nights} Nights / {pkg.duration_days} Days
                    </span>
                    <h4 className="mt-1 font-bold text-[#1a1a1a]">
                      {pkg.title}
                    </h4>
                    <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                      <MapPin className="h-3.5 w-3.5 text-[#e07a5f]" />
                      {pkg.location_label}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t pt-3">
                    <span className="text-sm font-bold text-[#0f4c5c]">
                      {pkg.price_display}
                    </span>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="inline-flex items-center gap-1 rounded-full bg-[#0f4c5c] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#e07a5f]"
                    >
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-xl bg-[#faf7f2] p-6 text-sm text-gray-700">
            Custom {dest.name} packages are tailored on demand — use the form
            above or{" "}
            <Link
              href="/packages"
              className="font-semibold text-[#0f4c5c] underline"
            >
              browse all packages
            </Link>
            .
          </div>
        )}
      </section>
    </div>
  );
}
