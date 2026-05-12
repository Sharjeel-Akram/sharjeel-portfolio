/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/favicon.ico', destination: '/favicon.svg', permanent: false },
    ]
  },
  images: {
    domains: ['github.com', 'avatars.githubusercontent.com', 'images.unsplash.com'],
  },
}

module.exports = nextConfig