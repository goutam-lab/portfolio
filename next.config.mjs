/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async rewrites() {
    return [
      {
        source: '/work/:slug',
        destination: '/work/:slug.html',
      },
      {
        source: '/eunia',
        destination: 'https://enuia.vercel.app/eunia',
      },
      {
        source: '/eunia/:path*',
        destination: 'https://enuia.vercel.app/eunia/:path*',
      },
    ];
  },
};

export default nextConfig;
