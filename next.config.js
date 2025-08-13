/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      }
    ],
    domains: [
      'localhost',
      'images.unsplash.com',
      'source.unsplash.com',
      'picsum.photos',
      'via.placeholder.com',
      'placehold.co',
      'imagedelivery.net',
      'cdn.shopify.com',
      'assets.website-files.com',
      'images.pexels.com',
      'res.cloudinary.com'
    ],
  },
}

module.exports = nextConfig
