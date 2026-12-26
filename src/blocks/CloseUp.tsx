import Link from 'next/link'
import { Media } from '@/components/Media'
import { getProduct } from '@/lib/content'
import { rupiah } from '@/lib/format'
import type { Block } from '@/types/content'

export async function CloseUp({ photo, title, text, product: slug }: Extract<Block, { blockType: 'closeUp' }>) {
  const product = await getProduct(slug)
  return (
    <section className="bg-ink text-paper md:grid md:grid-cols-2">
      <Media photo={photo} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-square object-cover md:aspect-auto md:h-[min(56vw,60rem)]" />
      <div className="flex flex-col justify-end px-4 pt-8 pb-12 md:p-12 lg:p-16">
        <h2 className="max-w-[12ch] text-5xl lg:text-7xl">{title}</h2>
        <p className="mt-5 max-w-[30rem] text-lg">{text}</p>
        {product && (
          <Link href={`/shop/${product.slug}`} className="mt-8 inline-flex min-h-12 items-center self-start bg-paper px-6 font-semibold text-ink transition-colors hover:bg-tag">
            {product.name}, {rupiah(product.price)}
          </Link>
        )}
      </div>
    </section>
  )
}
