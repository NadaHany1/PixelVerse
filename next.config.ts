import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  /** @type {import('next').NextConfig} */

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "suziurthjfvphrlwkyvy.supabase.co",
      },
    ],
  },
};

export default nextConfig;
