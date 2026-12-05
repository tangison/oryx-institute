import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  redirects: async () => [
    { source: "/spa", destination: "/corner-spa", permanent: true },
    { source: "/cornerspa", destination: "/corner-spa", permanent: true },
    { source: "/af/spa", destination: "/af/corner-spa", permanent: true },
    { source: "/af/cornerspa", destination: "/af/corner-spa", permanent: true },
    { source: "/privacy", destination: "/legal/privacy", permanent: true },
    { source: "/terms", destination: "/legal/terms", permanent: true },
    { source: "/af/privacy", destination: "/af/legal/privacy", permanent: true },
    { source: "/af/terms", destination: "/af/legal/terms", permanent: true },
    { source: "/Tangi", destination: "/tangi", permanent: true },
    { source: "/af/Tangi", destination: "/af/tangi", permanent: true },
    { source: "/zh", destination: "/", permanent: true },
    { source: "/zh/:path*", destination: "/:path*", permanent: true },
  ],
};

export default nextConfig;
