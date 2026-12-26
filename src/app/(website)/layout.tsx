import type { Metadata } from 'next'
import { Inter_Tight } from 'next/font/google'
import type { ReactNode } from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { getProducts, getSite } from '@/lib/content'
import { CartProvider } from '@/store/Cart.client'
import './globals.css'

const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight' })

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite()
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3200'
  return {
    metadataBase: new URL(base),
    title: { default: site.title, template: `%s | ${site.name}` },
    description: site.description,
    openGraph: { siteName: site.name, locale: 'id_ID', type: 'website', images: [`${base}/og.jpg`] },
    // Pratinjau di GitHub Pages jangan masuk mesin pencari.
    ...(process.env.GITHUB_PAGES === 'true' && { robots: { index: false, follow: false } }),
  }
}

export default async function WebsiteLayout({ children }: { children: ReactNode }) {
  const [site, products] = await Promise.all([getSite(), getProducts()])
  return (
    <html lang="id" className={sans.variable}>
      <body>
        <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-tag focus:px-4 focus:py-3">
          Langsung ke isi
        </a>
        <CartProvider products={products} order={site.order}>
          <Header />
          <main id="isi">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
