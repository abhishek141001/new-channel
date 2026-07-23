import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The MongoDB driver is a native/CJS package — let Node require it at runtime
  // instead of having the bundler try to trace and inline it.
  serverExternalPackages: ["mongodb"],
};

export default nextConfig;
