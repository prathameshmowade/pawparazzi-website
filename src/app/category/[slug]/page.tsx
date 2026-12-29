import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_CATEGORIES, BLOG_POSTS, getPostsByCategory } from "@/data/blogs";
import { BlogExplorer } from "@/components/BlogExplorer";

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = BLOG_CATEGORIES.find((c) => c.slug === slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: `${category.name} Articles`,
    description: `Browse ${category.name} pet care guides and articles from Pawparazzi.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = BLOG_CATEGORIES.find((c) => c.slug === slug);
  if (!category) {
    notFound();
  }

  const categoryPosts = getPostsByCategory(slug).sort((a, b) =>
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
            <Link href="/blogs" className="hover:underline">
              Blogs
            </Link>
            <span>/</span>
            <span>{category.name}</span>
          </div>
          <h1 className="mt-3 font-heading text-4xl font-bold text-brand-primary sm:text-5xl">
            Category: {category.name}
          </h1>
          <p className="mt-3 text-base text-neutral-800">
            Showing {categoryPosts.length} articles in {category.name}.
          </p>
        </div>
      </section>

      <section className="bg-brand-cream-soft py-14 sm:py-20">
        <div className="mx-auto max-w-[1290px] px-4 sm:px-6 lg:px-10">
          <BlogExplorer posts={BLOG_POSTS} initialCategory={slug} />
        </div>
      </section>
    </div>
  );
}
