import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Search } from "lucide-react";
import { BLOG_POSTS, getPostBySlug } from "@/data/blogs";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.description || post.excerpt,
  };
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

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const ordered = [...BLOG_POSTS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
  const currentIdx = ordered.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIdx < ordered.length - 1 ? ordered[currentIdx + 1] : null;
  const nextPost = currentIdx > 0 ? ordered[currentIdx - 1] : null;
  const recentPosts = ordered.filter((p) => p.slug !== post.slug).slice(0, 2);
  const related = ordered.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="bg-white py-[60px] lg:py-[100px]">
      <div className="mx-auto flex max-w-[1290px] flex-col gap-10 px-[20px] md:px-[40px] lg:flex-row lg:items-start xl:px-0">
        {/* Left Main Article Column */}
        <article className="w-full lg:w-[72%]">
          <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium text-[#A3342D]">
            {post.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="uppercase tracking-[1px] hover:underline"
              >
                {cat.name}
              </Link>
            ))}
            <span className="text-[#86898C]">{formatLongDate(post.publishedAt)}</span>
          </div>

          <h1 className="mt-3 font-heading text-[28px] font-medium leading-[1.2] text-black sm:text-[32px]">
            {post.title}
          </h1>

          <div className="mt-6 overflow-hidden rounded-[12px] bg-[#F1E8DB]">
            <img
              src={post.image}
              alt={post.title}
              className="max-h-[480px] w-full object-cover"
            />
          </div>

          <div
            className="article-prose mt-8 [&_h2]:font-heading [&_h2]:text-[30px] [&_h2]:font-medium [&_h2]:text-black sm:[&_h2]:text-[47px] [&_h3]:font-heading [&_h3]:text-[24px] [&_h3]:font-medium [&_h3]:text-black sm:[&_h3]:text-[35px]"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          {/* Post Navigation */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-y border-[#E5E5DC] py-6 sm:grid-cols-2">
            <div>
              {prevPost && (
                <Link href={`/${prevPost.slug}`} className="group block">
                  <span className="font-heading text-[12px] font-medium uppercase tracking-[1px] text-[#86898C]">
                    PREVIOUS
                  </span>
                  <p className="mt-1 font-heading text-[16px] font-medium text-black group-hover:text-[#A3342D]">
                    {prevPost.title}
                  </p>
                </Link>
              )}
            </div>
            <div className="sm:text-right">
              {nextPost && (
                <Link href={`/${nextPost.slug}`} className="group block">
                  <span className="font-heading text-[12px] font-medium uppercase tracking-[1px] text-[#86898C]">
                    NEXT
                  </span>
                  <p className="mt-1 font-heading text-[16px] font-medium text-black group-hover:text-[#A3342D]">
                    {nextPost.title}
                  </p>
                </Link>
              )}
            </div>
          </div>

          {/* ABOUT AUTHOR */}
          <div className="mt-8 rounded-[12px] border border-[#E5E5DC] bg-[#F9F9F1] p-6">
            <p className="font-heading text-[12px] font-medium uppercase tracking-[1px] text-[#A3342D]">
              ABOUT AUTHOR
            </p>
            <h4 className="mt-2 font-heading text-[20px] font-medium text-black">
              Pawparazzi
            </h4>
            <p className="mt-2 font-sans text-[15px] leading-[24px] text-[#86898C]">
              Sharing helpful pet grooming guides, breed care insights, and
              everyday wellness tips from our team of fellow pet parents in
              Hyderabad.
            </p>
          </div>

          {/* You May Also Like (2 Posts) */}
          <div className="mt-12">
            <h3 className="font-heading text-[26px] font-medium text-black sm:text-[32px]">
              You May Also Like
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/${r.slug}`}
                  className="group overflow-hidden rounded-[12px] border border-[#E5E5DC] bg-white transition-shadow hover:shadow-md"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#F1E8DB]">
                    <img
                      src={r.image}
                      alt={r.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="font-heading text-[18px] font-medium text-black group-hover:text-[#A3342D]">
                      {r.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </article>

        {/* Right Sidebar: Search + 2 Recent Posts */}
        <aside className="w-full lg:w-[28%] lg:border-l lg:border-[#E5E7DE] lg:pl-[30px]">
          <h3 className="mb-3 font-heading text-[19px] font-medium text-black">
            Search
          </h3>
          <Link
            href="/blogs"
            className="flex items-center justify-between rounded-[10px] border border-[#E5E7DE] px-4 py-2.5 font-sans text-[15px] text-[#86898C] hover:border-[#A3342D]"
          >
            <span>Search...</span>
            <Search className="h-4 w-4 text-[#A3342D]" />
          </Link>

          <div className="mt-8">
            <h3 className="font-heading text-[19px] font-medium text-black">
              Recent Posts
            </h3>
            <div className="mt-4 space-y-5">
              {recentPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/${rp.slug}`}
                  className="group flex items-start gap-3.5"
                >
                  <img
                    src={rp.image}
                    alt={rp.title}
                    className="h-[100px] w-[100px] shrink-0 rounded-[10px] bg-[#F1E8DB] object-cover"
                  />
                  <div className="min-w-0">
                    {rp.categories[0] && (
                      <span className="mb-1 inline-block font-heading text-[11px] font-medium uppercase tracking-[1px] text-[#A3342D]">
                        {rp.categories[0].name}
                      </span>
                    )}
                    <p className="line-clamp-3 font-heading text-[15px] font-medium leading-[20px] text-black group-hover:text-[#A3342D]">
                      {rp.title}
                    </p>
                    <p className="mt-1 font-sans text-[12px] text-[#86898C]">
                      {formatLongDate(rp.publishedAt)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
