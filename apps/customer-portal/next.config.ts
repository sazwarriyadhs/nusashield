import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/customer",
  poweredByHeader: false,
  turbopack: {
    root: path.resolve(__dirname, "../.."),
  },
};

export default nextConfig;