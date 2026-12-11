import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["unpdf", "mammoth"],
  // Dev only: the preview panel opens the app through a tunnel host.
  allowedDevOrigins: ["*.freebuff.site", "freebuff.site"],
};

export default nextConfig;
