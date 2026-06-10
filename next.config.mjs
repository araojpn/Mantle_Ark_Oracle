/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/tarot',
        destination: '/omikuji',
        permanent: true
      }
    ];
  }
};
export default nextConfig;
