import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: blog } = await supabase
    .from("blogs")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!blog) notFound();

  return (
    <div className="pt-16">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f4c5c] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Blogs
        </Link>

        <h1 className="mt-4 text-3xl font-bold text-[#1a1a1a] sm:text-4xl">
          {blog.title}
        </h1>
        <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <User className="h-3.5 w-3.5 text-[#e07a5f]" /> {blog.author}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-[#e07a5f]" />{" "}
            {blog.published_at}
          </span>
        </div>

        <img
          src={blog.image_url}
          alt={blog.title}
          className="mt-6 h-80 w-full rounded-2xl object-cover shadow-md sm:h-96"
        />

        <div className="mt-8 space-y-4 text-base leading-relaxed text-gray-700">
          <p className="font-medium text-[#1a1a1a]">{blog.excerpt}</p>
          <p>{blog.content}</p>
        </div>
      </div>
    </div>
  );
}
