import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type Category =
  | "basics"
  | "airport"
  | "accommodation"
  | "dining"
  | "shopping"
  | "emergency";

export const CATEGORIES: { slug: Category; title: string; description: string }[] = [
  {
    slug: "basics",
    title: "Greetings & Basic Phrases",
    description: "The first words and polite expressions every traveler should know before landing.",
  },
  {
    slug: "airport",
    title: "Airport & Transportation",
    description: "What to say at immigration, in taxis, on the subway, and on buses.",
  },
  {
    slug: "accommodation",
    title: "Hotels & Stays",
    description: "Checking in, asking for items, and handling problems at your accommodation.",
  },
  {
    slug: "dining",
    title: "Restaurants & Cafes",
    description: "Ordering food and drinks, asking about ingredients, and paying the bill.",
  },
  {
    slug: "shopping",
    title: "Shopping",
    description: "Asking prices, sizes, and trying things on while you shop.",
  },
  {
    slug: "emergency",
    title: "Emergencies & Asking for Help",
    description: "Phrases for when you're lost, feeling unwell, or need help fast.",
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
