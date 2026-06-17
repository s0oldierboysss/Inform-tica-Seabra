/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Serve o site estático (public/index.html) na URL raiz.
        { source: '/', destination: '/index.html' },
      ],
    }
  },
}

export default nextConfig
