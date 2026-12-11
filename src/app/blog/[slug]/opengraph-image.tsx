import { ImageResponse } from "next/og";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export default async function BlogOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  const title = post?.title || "Sahfee Engineering & Anti-Fraud Blog";
  const category = post?.category || "Blog";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050508",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(16, 185, 129, 0.24), transparent 55%)",
          padding: "64px",
          color: "#f4f4f6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span style={{ fontSize: "26px", fontWeight: 800, color: "#ffffff" }}>
            Sahfee
          </span>
          <span
            style={{
              padding: "6px 16px",
              borderRadius: "999px",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              background: "rgba(16, 185, 129, 0.14)",
              color: "#6ee7b7",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            {category}
          </span>
        </div>

        <div
          style={{
            fontSize: "52px",
            fontWeight: 800,
            lineHeight: 1.14,
            letterSpacing: "-0.025em",
            maxWidth: "1040px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#a1a1aa",
          }}
        >
          <span>Sahfee Open Source Blog</span>
          <span style={{ color: "#34d399" }}>
            Live Photo Authenticity &amp; Perceptual Hash Armor
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
