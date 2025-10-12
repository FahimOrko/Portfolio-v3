import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL("https://placeholder.pics/svg/**")],
  },
};

export default nextConfig;
