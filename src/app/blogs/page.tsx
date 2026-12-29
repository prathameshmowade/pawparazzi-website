import type { Metadata } from "next";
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
    <section className="bg-white pb-[70px] pt-[95px] lg:pt-[135px]">
      <div className="p6-section-px">
        <BlogExplorer posts={sortedPosts} />
      </div>
    </section>
  );
}
