import type { Metadata } from 'next'
import { getProducts } from '@/lib/content'
import { SortedProducts } from '@/store/SortedProducts.client'

export const metadata: Metadata = { title: 'Shop' }

export default async function ShopPage() {
  return (
    <div className="wrap pt-8 pb-20 md:pt-12 md:pb-28">
      <SortedProducts products={await getProducts()} />
    </div>
  )
}
