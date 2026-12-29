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
      <section className="bg-[#F1E8DB] py-14 sm:py-20">
        <div className="p6-section-px">
          <div className="flex items-center gap-2 font-heading text-[13px] font-medium uppercase tracking-[1px] text-[#A3342D]">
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
          <h1 className="mt-3 font-heading text-[36px] font-semibold leading-[1.1] text-[#A3342D] sm:text-[47px]">
            Category: {category.name}
          </h1>
          <p className="mt-3 font-sans text-[16px] text-black">
            Showing {categoryPosts.length} articles in {category.name}.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="p6-section-px">
          <BlogExplorer posts={BLOG_POSTS} initialCategory={slug} />
        </div>
      </section>
    </div>
  );
}
