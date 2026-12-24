import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Articles are read from disk when pages revalidate, so ship them with the server code.
  outputFileTracingIncludes: {
    "/": ["./content/articles/**"],
    "/services": ["./content/articles/**"],
    "/articles": ["./content/articles/**"],
    "/articles/[slug]": ["./content/articles/**"],
    "/sitemap.xml": ["./content/articles/**"],
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
