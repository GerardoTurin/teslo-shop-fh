// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // tus otras opciones…
   eslint: {
    ignoreDuringBuilds: true,
  },

};

export default nextConfig;
