import type { NextConfig } from 'next';

// Set only for the public preview on GitHub Pages: the folder the site is served from, without slashes.
const folder = process.env.PREVIEW_FOLDER;

const config: NextConfig = {
  images: { formats: ['image/avif', 'image/webp'], qualities: [75, 90], unoptimized: !!folder },
  env: { NEXT_PUBLIC_BASE: folder ? `/${folder}` : '' },
  ...(folder && { output: 'export', basePath: `/${folder}`, trailingSlash: true }),
};

export default config;
