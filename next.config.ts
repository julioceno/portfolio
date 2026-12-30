import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  // Preserve the project-owned AGENTS.md when running Next.js.
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: { unoptimized: true },
};

export default nextConfig;
