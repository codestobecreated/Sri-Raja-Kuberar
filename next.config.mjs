/** @type {import('next').NextConfig} */
// Django backend (see ../backend). All /api/* requests are proxied to it, so the site and the API share one origin.
const BACKEND_URL = process.env.BACKEND_URL || 'http://127.0.0.1:8000';

const nextConfig = {
  // Self-contained server build (.next/standalone) – the deploy copies it to the server and runs `node server.js`.
  output: 'standalone',
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${BACKEND_URL}/api/:path*` }];
  },
  // Old static URLs (poojas.html?id=â€¦) keep working: they redirect to the clean routes.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page([a-z0-9-]+).html', destination: '/:page', permanent: true },
    ];
  },
};

export default nextConfig;
