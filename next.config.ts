import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // One request less before first paint: the stylesheet goes into the page itself.
  experimental: { inlineCss: true },
  // Lets parallel builds of different designs use their own output folder.
  ...(process.env.DIST_DIR ? { distDir: process.env.DIST_DIR } : {}),
};

export default nextConfig;
