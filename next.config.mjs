/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/', destination: '/uz', permanent: false },
      { source: '/index.html', destination: '/uz', permanent: true },
      { source: '/services.html', destination: '/uz/services', permanent: true },
      { source: '/about.html', destination: '/uz/about', permanent: true },
      { source: '/team.html', destination: '/uz/team', permanent: true },
    ]
  },
}
export default nextConfig
