import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
if (process.env.NODE_ENV === "development") initOpenNextCloudflareForDev();
/** @type {import('next').NextConfig} */
const nextConfig = { images: { unoptimized: true }, trailingSlash: true };
export default nextConfig;
