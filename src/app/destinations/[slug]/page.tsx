import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { DestinationRequestForm } from "@/components/DestinationRequestForm";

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
            <span className="inline-block rounded-full bg-[#fc893b] px-4 py-1 text-xs font-bold">
              {dest.activities_count} Activities
            </span>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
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

      {/* Overview & Matching Packages */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[#1a1a1a]">
          About {dest.name}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600">
          {dest.description}
        </p>

        <h3 className="mt-12 text-xl font-bold text-[#1a1a1a]">
          Packages in {dest.name}
        </h3>
        {packages && packages.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md"
              >
                <img
                  src={pkg.image_url}
                  alt={pkg.title}
                  className="h-48 w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-xs font-semibold text-[#0017b5]">
                      {pkg.duration_nights} Nights / {pkg.duration_days} Days
                    </span>
                    <h4 className="mt-1 font-bold text-[#1a1a1a]">
                      {pkg.title}
                    </h4>
                    <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                      <MapPin className="h-3.5 w-3.5 text-[#fc893b]" />
                      {pkg.location_label}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t pt-3">
                    <span className="text-sm font-bold">
                      {pkg.price_display}
                    </span>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0017b5] hover:underline"
                    >
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-xl bg-[#f7f3ee] p-6 text-sm text-gray-700">
            Custom {dest.name} packages are tailored on demand — use the form
            above or{" "}
            <Link
              href="/packages"
              className="font-semibold text-[#0017b5] underline"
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
