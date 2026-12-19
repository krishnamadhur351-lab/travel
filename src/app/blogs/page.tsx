import Link from "next/link";
import { Calendar } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function BlogsPage() {
  const supabase = await createClient();
  const { data: blogs } = await supabase
    .from("blogs")
    .select("*")
    .order("published_at", { ascending: false });

  return (
    <div className="pt-16">
      <div className="bg-[#0f4c5c] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold sm:text-4xl">
            Travel Stories &amp; Guides
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Inspiration, seasonal tips, and insider itineraries from our travel
            experts.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {(blogs || []).map((blog) => (
            <Link
              key={blog.id}
              href={`/blogs/${blog.slug}`}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg"
            >
              <img
                src={blog.image_url}
                alt={blog.title}
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="p-6">
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#e07a5f]">
                  <Calendar className="h-3.5 w-3.5" />
                  {blog.published_at} · {blog.author}
                </p>
                <h2 className="mt-2 text-xl font-bold text-[#1a1a1a] group-hover:text-[#0f4c5c]">
                  {blog.title}
                </h2>
                <p className="mt-2 text-sm text-gray-600">{blog.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
