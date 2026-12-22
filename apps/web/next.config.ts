import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Addresses from the previous layout. Temporary (307) so browsers don't
  // cache them for good.
  async redirects() {
    return [
      // Point this at the PDF again when profile.resumeHref is set.
      { source: "/resume.pdf", destination: "/experience", permanent: false },
      { source: "/about", destination: "/experience", permanent: false },
      { source: "/projects", destination: "/work", permanent: false },
      {
        source: "/projects/:slug(clothstore|lendr)",
        destination: "/work/:slug",
        permanent: false,
      },
      { source: "/projects/:slug", destination: "/work", permanent: false },
      { source: "/notes", destination: "/work", permanent: false },
      { source: "/notes/:slug", destination: "/work", permanent: false },
    ];
  },
};

export default nextConfig;
