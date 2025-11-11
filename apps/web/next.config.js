import bundleAnalyzer from '@next/bundle-analyzer';
import createMDX from '@next/mdx';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    remarkPlugins: [
      // Without options
      'remark-gfm',
    ],
  },
});

/** @type {import('next').NextConfig} */
const nextConfig = withBundleAnalyzer({
  output: 'standalone',
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  reactStrictMode: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    optimizePackageImports: ['@mantine/core', '@mantine/hooks'],
  },
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      new URL('https://placehold.co/**'),
      new URL('https://c34fd3bf-0abc-4165-8626-514abdf8a4bc.selstorage.ru/**'),
      new URL('https://gts-core-prod-images.fra1.cdn.digitaloceanspaces.com/**'),
    ],
  },
});

export default withMDX(nextConfig);
