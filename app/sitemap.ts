import type { MetadataRoute } from "next";
import { CATEGORIES, getAllPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/about", "/contact", "/privacy-policy"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));

  const categoryPages = CATEGORIES.map((category) => ({
    url: `${SITE_URL}/${category.slug}`,
    lastModified: new Date(),
  }));

  const postPages = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...staticPages, ...categoryPages, ...postPages];
}
