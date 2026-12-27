/** @type {import('next').NextConfig} */
const isStatic = process.env.NEXT_PUBLIC_STATIC === "1";

const nextConfig = isStatic
  ? {
      // Cloudflare Pages static export build
      output: "export",
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {
      reactStrictMode: true,
    };

export default nextConfig;
