import type { NextConfig } from "next";

// The privacy policy moved to the Nituva website. Every path here forwards there for good.
// (A static export cannot redirect, and the vercel.json redirect did not apply on Vercel.)
const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [{ source: "/:path*", destination: "https://nituva.com/privacy", permanent: true }];
  },
};

export default nextConfig;
