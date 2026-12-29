"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Search } from "lucide-react";
import { BLOG_CATEGORIES, type BlogPost } from "@/data/blogs";

interface BlogExplorerProps {
  posts: BlogPost[];
  initialCategory?: string;
}

export function BlogExplorer({ posts, initialCategory = "all" }: BlogExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "all" ||
        post.categories.some((c) => c.slug === selectedCategory);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, query, selectedCategory]);

  return (
    <div>
      {/* Search + Category Filter Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-brand-border bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-4 py-1.5 font-heading text-xs font-semibold transition-colors ${
              selectedCategory === "all"
                ? "bg-brand-primary text-white"
                : "bg-brand-cream-soft text-black hover:bg-brand-cream"
            }`}
          >
            All ({posts.length})
          </button>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`rounded-full px-4 py-1.5 font-heading text-xs font-semibold transition-colors ${
                selectedCategory === cat.slug
                  ? "bg-brand-primary text-white"
                  : "bg-brand-cream-soft text-black hover:bg-brand-cream"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pet care guides..."
            aria-label="Search blog articles"
            className="w-full rounded-full border border-brand-border bg-brand-cream-soft/50 py-2 pl-10 pr-4 text-sm text-black outline-none focus:border-brand-primary"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-brand-border bg-white p-12 text-center">
          <p className="font-heading text-lg font-bold text-black">
            No articles match your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
            className="mt-4 rounded-full bg-brand-primary px-6 py-2 font-heading text-sm font-semibold text-white hover:bg-brand-hover"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-brand-border bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <Link href={`/${post.slug}`} className="aspect-[16/10] overflow-hidden bg-brand-cream">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {post.categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        className="rounded-full bg-brand-cream px-2.5 py-0.5 font-heading text-[11px] font-semibold text-brand-primary hover:bg-brand-primary hover:text-white"
                      >
                        {cat.name}
                      </Link>
                    ))}
                    <span className="ml-auto inline-flex items-center gap-1 text-xs text-brand-muted">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.publishedAt}
                    </span>
                  </div>

                  <Link href={`/${post.slug}`}>
                    <h2 className="mt-3 font-heading text-lg font-bold leading-snug text-black transition-colors group-hover:text-brand-primary">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-brand-slate">
                    {post.description || post.excerpt}
                  </p>
                </div>

                <Link
                  href={`/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-primary hover:underline"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
