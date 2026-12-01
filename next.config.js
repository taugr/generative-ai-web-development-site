const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
const basePath = siteUrl ? new URL(siteUrl).pathname.replace(/\/$/, '') : ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

module.exports = nextConfig
