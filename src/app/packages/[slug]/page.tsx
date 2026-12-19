import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PackageDetailClient } from "@/components/PackageDetailClient";

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: pkg } = await supabase
    .from("packages")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!pkg) {
    notFound();
  }

  return (
    <div className="pt-16">
      <PackageDetailClient pkg={pkg} />
    </div>
  );
}
