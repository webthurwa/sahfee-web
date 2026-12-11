import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, FileCode2 } from "lucide-react";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { SITE, SITE_URL } from "@/lib/site";
import { buildBlogPostingJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: {
      canonical: url,
      types: {
        "text/markdown": `https://github.com/webthurwa/sahfee-web/blob/main/content/blog/${post.slug}.md`,
      },
    },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: SITE.brand,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getAllBlogPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  const jsonLd = buildBlogPostingJsonLd({
    slug: post.slug,
    title: post.title,
    description: post.description,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    author: post.author,
    category: post.category,
    tags: post.tags,
    wordCount: post.wordCount,
    faqs: post.faqs,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Blog</span>
            </Link>

            <a
              href={`https://github.com/webthurwa/sahfee-web/blob/main/content/blog/${post.slug}.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 font-mono text-xs text-zinc-300 hover:bg-white/10 hover:text-white"
            >
              <FileCode2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>View Clean Markdown (.md)</span>
            </a>
          </div>

          {/* Header */}
          <header className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-300">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              </span>
              {post.updatedAt !== post.publishedAt && (
                <span>
                  Updated{" "}
                  <time dateTime={post.updatedAt}>{post.updatedAt}</time>
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              {post.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {post.description}
            </p>

            <div className="mt-5 flex items-center gap-3 text-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/15 font-bold text-emerald-300">
                S
              </div>
              <div>
                <p className="font-semibold text-white">{post.author}</p>
                <p className="text-xs text-zinc-400">{post.authorRole}</p>
              </div>
            </div>
          </header>

          {/* AEO Direct Answer (BLUF Summary Box) */}
          <aside
            aria-label="Key takeaway summary"
            className="mt-8 max-w-3xl rounded-2xl border border-emerald-500/35 bg-emerald-500/[0.07] p-5 sm:p-6"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Direct Answer / TL;DR
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-100 sm:text-base">
              {post.directAnswer}
            </p>
          </aside>

          {/* Body + Sticky Table of Contents */}
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div
                className="prose-sahfee"
                dangerouslySetInnerHTML={{ __html: post.html }}
              />

              {/* Article FAQ Section (AEO) */}
              {post.faqs.length > 0 && (
                <section
                  aria-labelledby="article-faq-heading"
                  className="mt-14 border-t border-white/10 pt-10"
                >
                  <h2
                    id="article-faq-heading"
                    className="text-2xl font-bold text-white"
                  >
                    Frequently Asked Questions
                  </h2>
                  <div className="mt-5 space-y-3">
                    {post.faqs.map((faq) => (
                      <details
                        key={faq.question}
                        className="group rounded-2xl border border-white/10 bg-[#0c0c12] px-5 py-4"
                      >
                        <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white sm:text-base">
                          <span>{faq.question}</span>
                          <span className="font-mono text-emerald-400 group-open:rotate-45">
                            +
                          </span>
                        </summary>
                        <p className="mt-3 border-t border-white/8 pt-3 text-sm leading-relaxed text-zinc-300">
                          {faq.answer}
                        </p>
                      </details>
                    ))}
                  </div>
                </section>
              )}

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar: TOC + Enterprise CTA */}
            <aside className="space-y-6 lg:col-span-4">
              {post.headings.length > 0 && (
                <nav
                  aria-label="Table of contents"
                  className="sticky top-24 rounded-2xl border border-white/10 bg-[#0c0c12] p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    On this page
                  </p>
                  <ul className="mt-3 space-y-2 text-sm">
                    {post.headings.map((h) => (
                      <li
                        key={h.id}
                        className={h.depth === 3 ? "pl-3 text-xs" : ""}
                      >
                        <a
                          href={`#${h.id}`}
                          className="block py-0.5 text-zinc-300 transition-colors hover:text-emerald-400"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="text-xs font-semibold text-white">
                      Protect your marketplace with Sahfee
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      Try live photo verification now or request a Managed Cloud
                      pilot.
                    </p>
                    <div className="mt-3 flex flex-col gap-2">
                      <a
                        href={SITE.liveVerifyUrl}
                        className="flex min-h-[40px] items-center justify-center rounded-xl bg-emerald-500 px-3 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
                      >
                        Try Live Verification
                      </a>
                      <Link
                        href="/enterprise#pilot-form"
                        className="flex min-h-[40px] items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-semibold text-white hover:bg-white/10"
                      >
                        Book Enterprise Pilot
                      </Link>
                    </div>
                  </div>
                </nav>
              )}
            </aside>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <section className="mt-16 border-t border-white/10 pt-12">
              <h2 className="text-xl font-bold text-white">Continue Reading</h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group rounded-2xl border border-white/10 bg-[#0c0c12] p-6 transition-colors hover:border-emerald-500/40"
                  >
                    <span className="text-xs font-semibold text-emerald-400">
                      {item.category}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-white group-hover:text-emerald-300">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400">
                      {item.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                      Read article
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
