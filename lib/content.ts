import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type Category = "culture" | "language" | "entertainment" | "travel-food";

export const CATEGORIES: { slug: Category; title: string; description: string }[] = [
  {
    slug: "culture",
    title: "Korean Culture & Etiquette",
    description: "Customs, manners, and everyday culture explained for visitors and newcomers.",
  },
  {
    slug: "language",
    title: "Korean Language & Slang",
    description: "Useful phrases, slang, and expressions you'll hear in K-dramas and real life.",
  },
  {
    slug: "entertainment",
    title: "K-Drama & K-Pop Guides",
    description: "Beginner-friendly recommendations and guides to Korean entertainment.",
  },
  {
    slug: "travel-food",
    title: "Travel & Food",
    description: "Travel tips, must-try dishes, and cafe recommendations across Korea.",
  },
];

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  category: Category;
  date: string;
}

export interface Post extends PostMeta {
  content: string;
}

function getCategoryDir(category: Category): string {
  return path.join(CONTENT_DIR, category);
}

function readPostFile(category: Category, fileName: string): Post {
  const filePath = path.join(getCategoryDir(category), fileName);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const slug = fileName.replace(/\.mdx?$/, "");

  return {
    slug,
    title: data.title,
    description: data.description,
    category: (data.category as Category) ?? category,
    date: data.date,
    content,
  };
}

export function getAllPosts(): Post[] {
  const posts: Post[] = [];

  for (const { slug: category } of CATEGORIES) {
    const dir = getCategoryDir(category);
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir).filter((file) => file.endsWith(".mdx"));
    for (const file of files) {
      posts.push(readPostFile(category, file));
    }
  }

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostsByCategory(category: Category): Post[] {
  return getAllPosts().filter((post) => post.category === category);
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getCategoryInfo(category: Category) {
  return CATEGORIES.find((c) => c.slug === category);
}
