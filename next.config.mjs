/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: { qualities: [75, 80, 85] },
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
