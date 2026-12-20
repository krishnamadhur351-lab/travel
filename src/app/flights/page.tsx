import { createClient } from "@/lib/supabase/server";
import { FlightsClient } from "@/components/FlightsClient";

export default async function FlightsPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string; cabin?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createClient();

  const { data: flights } = await supabase
    .from("flights")
    .select("*")
    .order("price_amount", { ascending: true });

  return (
    <div className="pt-16">
      <div className="bg-[#0f4c5c] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            Domestic &amp; International Flights
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Search popular routes, compare fares, and book with 24/7 TRAVELO
            flight concierge support.
          </p>
        </div>
      </div>

      <FlightsClient
        flights={flights || []}
        initialFrom={sp.from || ""}
        initialTo={sp.to || ""}
        initialCabin={sp.cabin || ""}
      />
    </div>
  );
}
