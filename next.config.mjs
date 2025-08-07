/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.builder.io',
      },
      {
        protocol: 'https',
        hostname: 'placeholder.com',
      }
    ]
  },
  // Ensure JSX is used instead of TypeScript
  experimental: {
    typedRoutes: false
  }
}

export default nextConfig
