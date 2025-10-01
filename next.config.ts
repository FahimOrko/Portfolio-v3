import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [new URL("https://placeholder.pics/svg/**")],
  },
};

export default nextConfig;
