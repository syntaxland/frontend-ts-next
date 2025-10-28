import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable the React Compiler (React 19 optimization)
  reactCompiler: true,

  // Allow optimized loading of images from specific external sources
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // allows all HTTPS image domains (wildcard)
      },
      {
        protocol: "http",
        hostname: "**", // optional: allows all HTTP domains too
      },
    ],
  },

  // (Optional) if you want to use the new app router features
  // experimental: {
  //   serverActions: true,
  // },
};

export default nextConfig;
