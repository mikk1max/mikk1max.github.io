import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Lets parallel builds of different designs use their own output folder.
  ...(process.env.DIST_DIR ? { distDir: process.env.DIST_DIR } : {}),
};

export default nextConfig;
