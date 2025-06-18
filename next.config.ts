import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  webpack(config) {
    // No siga enlaces simbólicos fuera de node_modules (evita entrar en AppData/Configuración local)
    config.resolve.symlinks = false;
    return config;
  },
};

export default nextConfig;
