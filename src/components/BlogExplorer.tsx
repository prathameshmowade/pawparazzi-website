"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { BlogPost } from "@/data/blogs";

interface BlogExplorerProps {
  posts: BlogPost[];
  initialCategory?: string;
}

function formatLongDate(iso: string): string {
  const parts = iso.split("-").map(Number);
  if (parts.length !== 3) return iso;
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function BlogExplorer({ posts, initialCategory = "all" }: BlogExplorerProps) {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        initialCategory === "all" ||
        post.categories.some((c) => c.slug === initialCategory);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, query, initialCategory]);

  const visiblePosts = filtered.slice(0, visibleCount);
  const recentPosts = posts.slice(0, 2);

  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
      {/* Left 72%: 3-Col Square-Thumb Blog Grid (No Category Pills) + LOAD MORE Pill */}
      <div className="w-full lg:w-[72%]">
        {visiblePosts.length === 0 ? (
          <div className="rounded-[12px] border border-[#E5E5DC] bg-[#F9F9F1] p-12 text-center">
            <p className="font-heading text-[19px] font-medium text-black">
              No articles match your search.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-4 rounded-[30px] bg-[#A3342D] px-6 py-2.5 font-heading text-[14px] font-medium text-white hover:bg-[#911B13]"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visiblePosts.map((post) => (
              <article key={post.slug} className="group flex flex-col">
                <Link
                  href={`/${post.slug}`}
                  className="aspect-square overflow-hidden rounded-[12px] bg-[#F1E8DB]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="mt-3">
                  <Link href={`/${post.slug}`}>
                    <h5 className="font-heading text-[20px] font-medium leading-[26px] text-black transition-colors group-hover:text-[#A3342D]">
                      {post.title}
                    </h5>
                  </Link>
                  <p className="mt-2 line-clamp-3 font-sans text-[14px] leading-[22px] text-[#86898C]">
                    {post.description || post.excerpt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {visibleCount < filtered.length && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 6)}
              className="rounded-[30px] bg-[#A3342D] px-8 py-3 font-heading text-[14px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#911B13]"
            >
              LOAD MORE
            </button>
          </div>
        )}
      </div>

      {/* Right 28%: Search & 2 Recent Posts matching Original */}
      <aside className="w-full lg:w-[28%] lg:border-l lg:border-[#E5E7DE] lg:pl-[30px]">
        <h3 className="mb-3 font-heading text-[19px] font-medium text-black">
          Search
        </h3>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center overflow-hidden rounded-[10px] border border-[#E5E7DE]"
        >
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(6);
            }}
            placeholder="Search..."
            aria-label="Search blog articles"
            className="w-full px-4 py-2.5 font-sans text-[15px] text-black outline-none placeholder:text-[#86898C]"
          />
          <button
            type="submit"
            aria-label="Search"
            className="px-3.5 py-2.5 text-[#A3342D] hover:text-[#911B13]"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>

        {/* Recent Posts (2 posts, 100x100 thumbs, uppercase category badge, formatted date) */}
        <div className="mt-8">
          <h3 className="font-heading text-[19px] font-medium text-black">
            Recent Posts
          </h3>
          <div className="mt-4 space-y-5">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/${post.slug}`}
                className="group flex items-start gap-3.5"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-[100px] w-[100px] shrink-0 rounded-[10px] bg-[#F1E8DB] object-cover"
                />
                <div className="min-w-0">
                  {post.categories[0] && (
                    <span className="mb-1 inline-block font-heading text-[11px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                      {post.categories[0].name}
                    </span>
                  )}
                  <p className="line-clamp-3 font-heading text-[15px] font-medium leading-[20px] text-black transition-colors group-hover:text-[#A3342D]">
                    {post.title}
                  </p>
                  <p className="mt-1 font-sans text-[12px] text-[#86898C]">
                    {formatLongDate(post.publishedAt)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
