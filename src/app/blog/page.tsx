import type { Metadata } from "next";
import { BookOpen, Rss } from "lucide-react";
import { getAllBlogCategories, getAllBlogPosts } from "@/lib/blog";
import { BASE_PATH, SITE_URL } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { BlogArchiveClient } from "@/components/interactive/BlogArchiveClient";

export const metadata: Metadata = {
  title: "Blog — Marketplace Anti-Fraud, Cryptography & Trust Engineering",
  description:
    "Deep technical guides, perceptual hashing benchmarks, and practical buyer/marketplace playbooks on stopping peer-to-peer photo scams.",
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default function BlogIndexPage() {
  const allPosts = getAllBlogPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    category: post.category,
    publishedAt: post.publishedAt,
    readingTimeMinutes: post.readingTimeMinutes,
  }));
  const categories = getAllBlogCategories();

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
                href={`${BASE_PATH}/rss.xml`}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 text-xs font-semibold text-zinc-200 hover:bg-white/10"
              >
                <Rss className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>RSS Feed</span>
              </a>
            </div>
          </div>

          <BlogArchiveClient posts={allPosts} categories={categories} />
        </div>
      </section>
    </>
  );
}
