import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blogs";
import { BlogExplorer } from "@/components/BlogExplorer";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Pet grooming guides, Hyderabad tick & flea prevention tips, breed care advice, and pet wellness insights from Pawparazzi.",
};

export default function BlogsPage() {
  const sortedPosts = [...BLOG_POSTS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );

  return (
    <div>
      <section className="bg-brand-cream py-14 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-primary">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Blogs</span>
          </div>
          <h1 className="mt-3 font-heading text-4xl font-bold text-brand-primary sm:text-5xl">
            Pawparazzi Pet Care Journal
          </h1>
          <p className="mt-4 max-w-2xl text-base text-neutral-800 sm:text-lg">
            Practical guides on dog &amp; cat grooming, breed-specific coat care,
            seasonal Hyderabad pet wellness, and gentle handling.
          </p>
        </div>
      </section>

      <section className="bg-brand-cream-soft py-14 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <BlogExplorer posts={sortedPosts} />
        </div>
      </section>
    </div>
  );
}
