import { ProductCard } from '@/components/ProductCard'
import { getProducts } from '@/lib/content'
import type { Block } from '@/types/content'

export async function ProductGrid({ title }: Extract<Block, { blockType: 'productGrid' }>) {
  const products = await getProducts()
  return (
    <section className="wrap pt-8 pb-14 md:py-24">
      <h2 className="mb-6 text-[clamp(1.4rem,7.3vw,1.875rem)] md:mb-10 md:text-5xl">{title}</h2>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 lg:grid-cols-4">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  )
}
