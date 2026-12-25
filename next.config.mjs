/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: { qualities: [75, 80, 85] },
  // Only www.gtmsage.in should be visited and indexed: send the Vercel address there.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "gtmsage.vercel.app" }],
        destination: "https://www.gtmsage.in/:path*",
        permanent: true,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
