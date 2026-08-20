import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: produces plain HTML/CSS/JS in ./out — no Node server needed.
  output: "export",
  // S3 + CloudFront serve /path/index.html, so we need trailing slashes.
  trailingSlash: true,
  images: {
    // next/image optimisation needs a server; static export uses the raw files.
    unoptimized: true,
  },
};

export default nextConfig;
