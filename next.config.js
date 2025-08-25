/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['iplt20.com', 'static.iplt20.com'],
  },
}

module.exports = nextConfig