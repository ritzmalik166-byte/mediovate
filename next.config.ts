import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/it-solutions", destination: "/", permanent: true },
      {
        source: "/it-solutions/services/:path*",
        destination: "/services/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "otherassets.blob.core.windows.net",
        pathname: "/mediovate/**",
      },
    ],
  },
};

export default nextConfig;
