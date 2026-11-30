/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // 11 GAR feeder hostnames, all served by this one app (middleware
  // routes host -> /feeders/<slug>). Each is also reachable via www;
  // nginx handles www->apex 301 at the edge so Next doesn't need to.
  reactStrictMode: true,
}
module.exports = nextConfig
