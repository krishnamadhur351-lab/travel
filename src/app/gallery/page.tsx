import { createClient } from "@/lib/supabase/server";

export default async function GalleryPage() {
  const supabase = await createClient();
  const { data: destinations } = await supabase
    .from("destinations")
    .select("id, name, image_url")
    .order("display_order");

  return (
    <div className="pt-16">
      <div className="bg-[#0017b5] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold sm:text-4xl">Travel Gallery</h1>
          <p className="mt-2 text-sm text-white/80">
            Moments captured across our favorite destinations.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-12 sm:grid-cols-2 sm:px-6 md:grid-cols-3 lg:px-8">
        {(destinations || []).map((d) => (
          <div
            key={d.id}
            className="group relative h-64 overflow-hidden rounded-2xl shadow-md"
          >
            <img
              src={d.image_url}
              alt={d.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <p className="absolute bottom-4 left-4 text-base font-bold text-white">
              {d.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
