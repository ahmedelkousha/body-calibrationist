import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: [
    "firebase",
    "@firebase/app",
    "@firebase/auth",
    "@firebase/firestore",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns:[
      {
        protocol:'https',
        hostname:'images.unsplash.com'
      },
      {
        protocol:'https',
        hostname:'plus.unsplash.com'
      },
    ]
  },
  allowedDevOrigins: ['192.168.1.3', '192.168.0.112', '192.168.1.10']
};

export default nextConfig;
