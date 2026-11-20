import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets devices on the same local network use the development server.
  allowedDevOrigins: ["192.168.1.80"],
};

export default nextConfig;
