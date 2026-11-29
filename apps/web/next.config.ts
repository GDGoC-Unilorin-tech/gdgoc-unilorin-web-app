import type { NextConfig } from "next";
import { resolve } from "node:path";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: resolve(process.cwd(), "../.."),
  },
};

export default nextConfig;
