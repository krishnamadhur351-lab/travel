import { createClient } from "@/lib/supabase/server";
import { PackagesFilterClient } from "@/components/PackagesFilterClient";

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string; theme?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createClient();

  const [{ data: packages }, { data: themes }] = await Promise.all([
    supabase
      .from("packages")
      .select("*")
      .order("created_at", { ascending: true }),
    supabase
      .from("themes")
      .select("*")
      .order("display_order", { ascending: true }),
  ]);

  return (
    <div className="pt-16">
      <div className="bg-[#0017b5] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Holiday Packages
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Browse customizable domestic &amp; international tours curated by
            TravelCults experts.
          </p>
        </div>
      </div>

      <PackagesFilterClient
        packages={packages || []}
        themes={themes || []}
        initialDestination={sp.destination || ""}
        initialTheme={sp.theme || ""}
      />
    </div>
  );
}
