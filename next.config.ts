import type { NextConfig } from "next";

/**
 * Next.js 16 Configuration.
 * Ensures environment variables are properly mapped for Turbopack.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Required to render Cloudinary assets securely
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
};

export default nextConfig;