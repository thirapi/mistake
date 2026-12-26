import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductCard } from '@/components/ProductCard'
import { getProduct, getProducts } from '@/lib/content'
import { ProductDetail } from '@/store/ProductDetail.client'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getProducts()).map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug)
  return { title: product?.name, description: product?.description }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = await getProduct(slug)
  if (!product) notFound()
  const others = (await getProducts()).filter((p) => p.slug !== slug)
  return (
    <>
      <ProductDetail key={slug} product={product} />
      <section className="wrap pt-16 pb-20 md:pt-24 md:pb-28">
        <h2 className="mb-6 text-3xl md:mb-8 md:text-4xl">Lainnya dari {product.collection}</h2>
        <div className="no-bar -mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:gap-x-5 md:px-0">
          {others.map((p) => <div key={p.slug} className="w-[44vw] shrink-0 snap-start md:w-auto"><ProductCard product={p} /></div>)}
        </div>
      </section>
    </>
  )
}
