import type { NextConfig } from 'next'
import path from 'path'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname, './'),
  // Ignore TypeScript errors from three.js internals during build
  typescript: {
    ignoreBuildErrors: false,
  },
}

export default nextConfig
