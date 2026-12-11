import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.40.8",
    "*.trycloudflare.com",
    "*.ngrok-free.app",
    "*.lhr.life",
  ],
  images: {
    unoptimized: false,
  },
};

export default nextConfig;
