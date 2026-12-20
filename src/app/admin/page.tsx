import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.app_metadata?.role !== "admin") {
    redirect("/admin/login");
  }

  const [
    { data: enquiries },
    { data: packages },
    { data: destinations },
    { data: cruises },
    { data: hotels },
    { data: visas },
    { data: blogs },
    { data: testimonials },
    { data: subscribers },
    { data: users },
    { data: flights },
    { data: siteSettings },
  ] = await Promise.all([
    supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("packages")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("destinations")
      .select("*")
      .order("display_order", { ascending: true }),
    supabase.from("cruises").select("*").order("created_at", { ascending: false }),
    supabase.from("hotels").select("*").order("created_at", { ascending: false }),
    supabase.from("visas").select("*").order("country", { ascending: true }),
    supabase
      .from("blogs")
      .select("*")
      .order("published_at", { ascending: false }),
    supabase
      .from("testimonials")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("newsletter_subscribers")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("flights")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase.from("site_settings").select("*").eq("id", "default").single(),
  ]);

  return (
    <AdminDashboardClient
      userEmail={user.email || "admin"}
      initialEnquiries={enquiries || []}
      initialPackages={packages || []}
      initialDestinations={destinations || []}
      initialCruises={cruises || []}
      initialHotels={hotels || []}
      initialVisas={visas || []}
      initialBlogs={blogs || []}
      initialTestimonials={testimonials || []}
      initialSubscribers={subscribers || []}
      initialUsers={users || []}
      initialFlights={flights || []}
      initialSiteSettings={siteSettings}
    />
  );
}
