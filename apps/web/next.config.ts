import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Addresses from the previous layout. Temporary (307) so browsers don't
  // cache them for good.
  async redirects() {
    return [
      { source: "/about", destination: "/experience", permanent: false },
      { source: "/projects", destination: "/work", permanent: false },
      { source: "/projects/:slug", destination: "/work", permanent: false },
      { source: "/notes", destination: "/writing", permanent: false },
      { source: "/notes/:slug", destination: "/writing/:slug", permanent: false },
    ];
  },
};

export default nextConfig;
