/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.pngmart.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;