import { createClient } from "@/lib/supabase/server";
import { HomeSections } from "@/components/HomeSections";

export default async function HomePage() {
  const supabase = await createClient();

  const [
    { data: destinations },
    { data: flights },
    { data: blogs },
    { data: testimonials },
  ] = await Promise.all([
    supabase
      .from("destinations")
      .select("*")
      .order("display_order", { ascending: true }),
    supabase
      .from("flights")
      .select("*")
      .eq("is_featured", true)
      .order("price_amount", { ascending: true }),
    supabase
      .from("blogs")
      .select("*")
      .order("published_at", { ascending: false }),
    supabase
      .from("testimonials")
      .select("*")
      .eq("is_approved", true)
      .order("created_at", { ascending: false }),
  ]);

  return (
    <HomeSections
      destinations={destinations || []}
      flights={flights || []}
      blogs={blogs || []}
      testimonials={testimonials || []}
    />
  );
}
