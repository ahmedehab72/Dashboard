import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   remotePatterns:[
      {
        protocol:"https",
      }
    ],
     images: {
    domains: ['images.pexels.com'],
  },
};

export default nextConfig;
