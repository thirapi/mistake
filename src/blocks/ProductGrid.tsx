import { ProductCard } from '@/components/ProductCard'
import { getProducts } from '@/lib/content'
import type { Block } from '@/types/content'

export async function ProductGrid({ title }: Extract<Block, { blockType: 'productGrid' }>) {
  const products = await getProducts()
  return (
    <section className="wrap pt-8 pb-14 md:py-24">
      <h2 className="mb-6 text-[clamp(1.625rem,7.5vw,2.25rem)] md:mb-10 md:text-5xl">{title}</h2>
      <div className="-mx-4 grid grid-cols-2 gap-x-0.5 gap-y-7 md:mx-0 md:gap-x-5 lg:grid-cols-4">
        {products.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  )
}
