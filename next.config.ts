import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "scholar.googleusercontent.com",
        pathname: "/citations/**",
      },
    ],
  },
};

export default nextConfig;
