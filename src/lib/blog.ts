import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { FaqItem } from "./jsonld";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogHeading {
  depth: number;
  text: string;
  id: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  directAnswer: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  authorRole: string;
  category: string;
  tags: string[];
  featured: boolean;
  readingTimeMinutes: number;
  wordCount: number;
  faqs: FaqItem[];
}

export interface BlogPost extends BlogPostMeta {
  content: string;
  rawMarkdown: string;
  html: string;
  headings: BlogHeading[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~()[\]{}'"!?,.:;/\\]+/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractHeadings(markdown: string): BlogHeading[] {
  const headings: BlogHeading[] = [];
  const lines = markdown.split("\n");
  let inCodeBlock = false;
  const seen = new Map<string, number>();

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;
    const depth = match[1].length;
    const text = match[2].replace(/[*_`[\]]/g, "").trim();
    const baseId = slugifyHeading(text);
    const count = seen.get(baseId) ?? 0;
    seen.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count}`;
    headings.push({ depth, text, id });
  }
  return headings;
}

function renderMarkdownWithHeadingIds(markdown: string): string {
  const seen = new Map<string, number>();
  const renderer = new marked.Renderer();

  renderer.heading = function ({ tokens, depth }) {
    const html = this.parser.parseInline(tokens);
    const plain = html.replace(/<[^>]+>/g, "").trim();
    const baseId = slugifyHeading(plain);
    const count = seen.get(baseId) ?? 0;
    seen.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count}`;
    return `<h${depth} id="${id}">${html}</h${depth}>\n`;
  };

  return marked.parse(markdown, {
    renderer,
    gfm: true,
    breaks: false,
  }) as string;
}

function parsePostFile(fileName: string): BlogPost {
  const slug = fileName.replace(/\.mdx?$/, "");
  const fullPath = path.join(BLOG_DIR, fileName);
  const rawFile = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(rawFile);

  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const readingTimeMinutes = Math.max(1, Math.ceil(words / 220));
  const headings = extractHeadings(content);
  const html = renderMarkdownWithHeadingIds(content);

  const faqs: FaqItem[] = Array.isArray(data.faqs)
    ? data.faqs
        .filter(
          (f: unknown): f is FaqItem =>
            typeof f === "object" &&
            f !== null &&
            typeof (f as FaqItem).question === "string" &&
            typeof (f as FaqItem).answer === "string"
        )
        .map((f) => ({ question: f.question, answer: f.answer }))
    : [];

  return {
    slug,
    title: String(data.title || slug),
    description: String(data.description || ""),
    directAnswer: String(data.directAnswer || data.description || ""),
    publishedAt: String(data.publishedAt || "2026-12-04"),
    updatedAt: String(data.updatedAt || data.publishedAt || "2026-12-04"),
    author: String(data.author || "Sahfee Engineering"),
    authorRole: String(data.authorRole || "Trust & Cryptography Team"),
    category: String(data.category || "Engineering"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    readingTimeMinutes,
    wordCount: words,
    faqs,
    content,
    rawMarkdown: rawFile,
    html,
    headings,
  };
}

export function getAllBlogPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));

  return files
    .map(parsePostFile)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  if (!safeSlug || safeSlug !== slug) return null;

  for (const ext of [".md", ".mdx"]) {
    const filePath = path.join(BLOG_DIR, `${safeSlug}${ext}`);
    if (fs.existsSync(filePath)) {
      return parsePostFile(`${safeSlug}${ext}`);
    }
  }
  return null;
}

export function getAllBlogCategories(): string[] {
  const categories = new Set<string>();
  for (const post of getAllBlogPosts()) {
    categories.add(post.category);
  }
  return Array.from(categories).sort();
}
