import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  // Versi Indonesia dirender di /id/..., tetapi alamat yang dilihat pengunjung tanpa awalan.
  redirects: async () => [
    { source: "/id", destination: "/", permanent: true },
    { source: "/id/:path+", destination: "/:path+", permanent: true },
  ],
  rewrites: async () => [
    { source: "/", destination: "/id" },
    { source: "/:path((?!(?:en|id|_next)(?:/|$)).+)", destination: "/id/:path" },
  ],
};

export default nextConfig;
