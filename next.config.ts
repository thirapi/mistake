import type { NextConfig } from 'next'
import pages from './src/lib/pages.json'

// GITHUB_PAGES=true: situs dibangun jadi file statis di folder out/.
const githubPages: NextConfig = {
  output: 'export',
  basePath: pages.basePath,
  trailingSlash: true,
  images: {
    loader: 'custom',
    loaderFile: './src/lib/pagesImageLoader.ts',
    imageSizes: pages.widths.slice(0, 3),
    deviceSizes: pages.widths.slice(3),
  },
}

const config: NextConfig = { turbopack: { root: import.meta.dirname } }

export default process.env.GITHUB_PAGES === 'true' ? { ...config, ...githubPages } : config
