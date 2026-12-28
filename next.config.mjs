/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  // Existing saved galleries can still contain the original JPG paths.
  async rewrites() {
    return {
      fallback: [
        ...["gallery", "portfolio", "sequence", "how-it-works", "services", "why-mrida"].map((folder) => ({
          source: `/${folder}/:name.jpg`,
          destination: `/media/${folder}/:name.webp`,
        })),
        { source: "/hero-:name.jpg", destination: "/media/hero-:name.webp" },
        { source: "/hero-:name.mp4", destination: "/media/hero-:name.mp4" },
      ],
    };
  },
  env: {
    NEXT_PUBLIC_MRIDA_CHUNK_UPLOAD: String(
      process.env.MRIDA_STORAGE === "mongodb",
    ),
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
