/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  experimental: { inlineCss: true },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
