import { NextResponse } from "next/server";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return new NextResponse("Article not found.", { status: 404 });
  }

  const faqBlock =
    post.faqs.length > 0
      ? `\n\n## Frequently Asked Questions\n\n${post.faqs
          .map((faq) => `### ${faq.question}\n\n${faq.answer}`)
          .join("\n\n")}`
      : "";

  const markdown = [
    `# ${post.title}`,
    "",
    `> ${post.directAnswer}`,
    "",
    `- **Canonical URL:** ${SITE_URL}/blog/${post.slug}`,
    `- **Published:** ${post.publishedAt}`,
    `- **Updated:** ${post.updatedAt}`,
    `- **Category:** ${post.category}`,
    `- **Author:** ${post.author} (${post.authorRole})`,
    "",
    "---",
    "",
    post.content.trim(),
    faqBlock,
    "",
  ].join("\n");

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
