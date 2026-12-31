import type { NextConfig } from "next";
import { BASE_PATH } from "./src/config/site";

const nextConfig: NextConfig = {
  output: "export",
  basePath: BASE_PATH,
  trailingSlash: true,
  agentRules: false,
  images: { unoptimized: true },
};

export default nextConfig;
