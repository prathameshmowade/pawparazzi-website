import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { BLOG_POSTS, getPostBySlug } from "@/data/blogs";
import { BookingCtaBanner } from "@/components/BookingCtaBanner";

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

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div>
      {/* Article Header */}
      <section className="bg-brand-cream py-12 sm:py-16">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-widest text-brand-primary hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Articles
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {post.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="rounded-full bg-white px-3 py-1 font-heading text-xs font-semibold text-brand-primary shadow-sm hover:bg-brand-primary hover:text-white"
              >
                {cat.name}
              </Link>
            ))}
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-slate">
              <Calendar className="h-3.5 w-3.5" />
              Published {post.publishedAt}
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-bold leading-tight text-black sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          {post.description && (
            <p className="mt-4 text-base leading-relaxed text-brand-slate sm:text-lg">
              {post.description}
            </p>
          )}
        </div>
      </section>

      {/* Featured Image + Article Body */}
      <article className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-brand-border bg-brand-cream">
            <img
              src={post.image}
              alt={post.title}
              className="max-h-[480px] w-full object-cover"
            />
          </div>

          <div
            className="article-prose mt-10"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </div>
      </article>

      {/* Related Guides */}
      <section className="border-t border-brand-border bg-brand-cream-soft py-14 sm:py-16">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <h2 className="font-heading text-2xl font-bold text-black sm:text-3xl">
            More Pet Care Guides
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/${r.slug}`}
                className="group overflow-hidden rounded-2xl border border-brand-border bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-brand-cream">
                  <img
                    src={r.image}
                    alt={r.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-base font-bold text-black group-hover:text-brand-primary">
                    {r.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-brand-slate">
                    {r.description || r.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingCtaBanner />
    </div>
  );
}
