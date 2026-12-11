"use client";

import { useState } from "react";
import Link from "next/link";

export interface BlogSummaryItem {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readingTimeMinutes: number;
}

export function BlogArchiveClient({
  posts,
  categories,
}: {
  posts: BlogSummaryItem[];
  categories: string[];
}) {
  const [activeCategory, setActiveCategory] = useState("");

  const filteredPosts = activeCategory
    ? posts.filter(
        (post) => post.category.toLowerCase() === activeCategory.toLowerCase()
      )
    : posts;

  return (
    <>
      <nav
        aria-label="Blog categories"
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => setActiveCategory("")}
          className={`inline-flex min-h-[40px] cursor-pointer items-center rounded-full border px-4 text-xs font-semibold transition-colors ${
            !activeCategory
              ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
              : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25"
          }`}
        >
          All Articles ({posts.length})
        </button>
        {categories.map((cat) => {
          const isSelected =
            cat.toLowerCase() === activeCategory.toLowerCase();
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`inline-flex min-h-[40px] cursor-pointer items-center rounded-full border px-4 text-xs font-semibold transition-colors ${
                isSelected
                  ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                  : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </nav>

      <div className="mt-12">
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0c0c12] p-10 text-center">
            <h2 className="text-lg font-bold text-white">
              No articles found in this category yet
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Browse all published Sahfee engineering and anti-fraud guides.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("")}
              className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-zinc-950"
            >
              View all articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c0c12] p-6 transition-colors hover:border-emerald-500/40"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-semibold text-emerald-300">
                      {post.category}
                    </span>
                    <span>{post.readingTimeMinutes} min read</span>
                  </div>
                  <h2 className="mt-4 text-xl font-bold leading-snug text-white">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-emerald-300"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {post.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4 text-xs text-zinc-400">
                  <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                  <div className="flex items-center gap-3">
                    <a
                      href={`https://github.com/webthurwa/sahfee-web/blob/main/content/blog/${post.slug}.md`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-zinc-400 hover:text-zinc-200"
                      title="Raw Markdown on GitHub"
                    >
                      .md
                    </a>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-semibold text-emerald-400 hover:text-emerald-300"
                    >
                      Read &rarr;
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
