import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // The old multi-page layout was folded into the home page. Temporary (307)
  // so browsers don't cache these if a page comes back.
  async redirects() {
    return [
      { source: "/about", destination: "/#experience", permanent: false },
      { source: "/projects", destination: "/#work", permanent: false },
      { source: "/projects/:slug", destination: "/#work", permanent: false },
    ];
  },
};

export default nextConfig;
