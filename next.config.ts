import type { NextConfig } from 'next';
import withRspack from 'next-rspack';

const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
const basePath = isGithubActions ? process.env.BASE_PATH || '' : '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath,
  /* config options here */
};

export default withRspack(nextConfig);
