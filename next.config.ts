import type { NextConfig } from "next";
// Ensure env validation runs at build/start time
import "./src/env";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Use supported top-level Turbopack config instead of deprecated experimental.turbo
  turbopack: {},
};

export default nextConfig;
