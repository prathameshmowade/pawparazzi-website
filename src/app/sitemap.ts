import type { MetadataRoute } from "next";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blogs";
import { getSiteUrl } from "@/data/site";

const STATIC_ROUTES = [
  "",
  "/services",
  "/pet-grooming",
  "/pet-photography",
  "/madhapur",
  "/nallagandla",
  "/telangana",
  "/blogs",
  "/about-us",
  "/contact-us",
  "/privacy-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" || route === "/blogs" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const categoryEntries: MetadataRoute.Sitemap = BLOG_CATEGORIES.map((category) => ({
    url: `${siteUrl}/category/${category.slug}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const postEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${siteUrl}/${post.slug}`,
    lastModified: post.publishedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...categoryEntries, ...postEntries];
}
