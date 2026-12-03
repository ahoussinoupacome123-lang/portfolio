import type { NextConfig } from "next";

/**
 * GitHub Pages serves static files only, so the site is exported as HTML.
 *
 * When the site lives at https://<user>.github.io/<repo>, every URL needs the
 * /<repo> prefix. The deploy workflow sets NEXT_PUBLIC_BASE_PATH automatically;
 * leave it empty for a user/organisation Pages site or a custom domain.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  // Pages has no image optimisation server; the screenshots are pre-compressed WebP.
  images: { unoptimized: true },
  // Emit /404/index.html style paths so Pages resolves deep links cleanly.
  trailingSlash: true,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
};

export default nextConfig;
