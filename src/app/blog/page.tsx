import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, FileText, Rss } from "lucide-react";
import { getAllBlogCategories, getAllBlogPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Blog — Marketplace Anti-Fraud, Cryptography & Trust Engineering",
  description:
    "Deep technical guides, perceptual hashing benchmarks, and practical buyer/marketplace playbooks on stopping peer-to-peer photo scams.",
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const activeCategory = params.category || "";
  const allPosts = getAllBlogPosts();
  const categories = getAllBlogCategories();
  const filteredPosts = activeCategory
    ? allPosts.filter(
        (post) => post.category.toLowerCase() === activeCategory.toLowerCase()
      )
    : allPosts;

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", item: SITE_URL },
    { name: "Blog", item: `${SITE_URL}/blog` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="bg-grid-radial border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Sahfee Knowledge Base
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Engineering &amp; Anti-Fraud Blog
              </h1>
              <p className="mt-4 text-base text-zinc-300">
                Actionable research on marketplace photo hijacking, Ed25519
                image provenance, perceptual hashing benchmarks, and trust
                architecture.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href="/rss.xml"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-zinc-200 hover:bg-white/10"
              >
                <Rss className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>RSS Feed</span>
              </a>
              <a
                href="/llms.txt"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-zinc-200 hover:bg-white/10"
              >
                <FileText className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>llms.txt</span>
              </a>
            </div>
          </div>

          {/* Category filter pills */}
          <nav
            aria-label="Blog categories"
            className="mt-8 flex flex-wrap gap-2"
          >
            <Link
              href="/blog"
              className={`inline-flex min-h-[40px] items-center rounded-full border px-4 text-xs font-semibold transition-colors ${
                !activeCategory
                  ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                  : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25"
              }`}
            >
              All Articles ({allPosts.length})
            </Link>
            {categories.map((cat) => {
              const isSelected =
                cat.toLowerCase() === activeCategory.toLowerCase();
              return (
                <Link
                  key={cat}
                  href={`/blog?category=${encodeURIComponent(cat)}`}
                  className={`inline-flex min-h-[40px] items-center rounded-full border px-4 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                      : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25"
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0c0c12] p-10 text-center">
              <h2 className="text-lg font-bold text-white">
                No articles found in this category yet
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Browse all published Sahfee engineering and anti-fraud guides.
              </p>
              <Link
                href="/blog"
                className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-zinc-950"
              >
                View all articles
              </Link>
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
                        href={`/blog/${post.slug}.md`}
                        className="font-mono text-[11px] text-zinc-400 hover:text-zinc-200"
                        title="Raw Markdown for LLMs and developers"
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
      </section>
    </>
  );
}
