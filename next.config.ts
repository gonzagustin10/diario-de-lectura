import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Las portadas solo pueden venir de Project Gutenberg.
    remotePatterns: [{ protocol: "https", hostname: "www.gutenberg.org", pathname: "/cache/epub/**" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
