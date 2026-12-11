import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  typedRoutes: true,
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    const insightCategories = [
      ["Engineering", "engineering"],
      ["Cloud", "cloud"],
      ["SEO", "seo"],
      ["Performance", "performance"],
      ["Brand & Social", "brand-social"],
      ["AI", "ai"],
    ];
    return {
      beforeFiles: insightCategories.flatMap(([name, slug]) => [
        {
          source: "/insights",
          has: [{ type: "query" as const, key: "category", value: name }],
          destination: `/insights/category/${slug}`,
        },
        {
          source: "/insights/page/:n",
          has: [{ type: "query" as const, key: "category", value: name }],
          destination: `/insights/category/${slug}/page/:n`,
        },
      ]),
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
