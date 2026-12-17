import type { NextConfig } from 'next';

// Set only for the public preview on GitHub Pages: the folder the site is served from, without slashes.
const folder = process.env.PREVIEW_FOLDER;
// The preview's own address, so its links and sharing pictures point at the preview. GitHub sets the owner while it builds.
const owner = process.env.GITHUB_REPOSITORY_OWNER;
const site = folder && owner ? `https://${owner.toLowerCase()}.github.io/${folder}` : '';

const config: NextConfig = {
  images: { formats: ['image/avif', 'image/webp'], qualities: [75, 90], unoptimized: !!folder },
  env: { NEXT_PUBLIC_BASE: folder ? `/${folder}` : '', NEXT_PUBLIC_SITE: site },
  ...(folder && { output: 'export', basePath: `/${folder}`, trailingSlash: true }),
};

export default config;
