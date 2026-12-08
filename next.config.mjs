/** @type {import('next').NextConfig} */
const nextConfig = {
  // Plain HTML. Gzip makes some local previews show a binary page instead of the site.
  compress: false,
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
