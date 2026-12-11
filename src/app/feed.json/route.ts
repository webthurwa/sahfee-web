import { NextResponse } from "next/server";
import { getAllBlogPosts } from "@/lib/blog";
import { SITE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const posts = getAllBlogPosts();

  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: `${SITE.brand} Blog`,
    home_page_url: `${SITE_URL}/blog`,
    feed_url: `${SITE_URL}/feed.json`,
    description: SITE.description,
    language: "en-US",
    items: posts.map((post) => ({
      id: `${SITE_URL}/blog/${post.slug}`,
      url: `${SITE_URL}/blog/${post.slug}`,
      title: post.title,
      summary: post.description,
      content_text: post.directAnswer,
      date_published: new Date(post.publishedAt).toISOString(),
      date_modified: new Date(post.updatedAt).toISOString(),
      authors: [{ name: post.author }],
      tags: post.tags,
    })),
  };

  return NextResponse.json(feed, {
    status: 200,
    headers: {
      "Content-Type": "application/feed+json; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
