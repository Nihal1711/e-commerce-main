import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/apis/:path*",   // Match all requests starting with /apis
        destination: "https://mymirrar.com/:path*", // Proxy to backend
      },
    ];
  },
};
export default nextConfig;


