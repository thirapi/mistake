import Link from 'next/link'
import { rupiah } from '@/lib/format'
import type { Product } from '@/types/content'
import { Media } from './Media'

const sizes = '(min-width: 768px) 32vw, 50vw'

export function ProductCard({ product, preload }: { product: Product; preload?: boolean }) {
  const [front, back] = product.photos
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="relative aspect-4/5 overflow-hidden bg-stage">
        <Media photo={front} sizes={sizes} preload={preload} className="size-full object-cover mix-blend-multiply transition-opacity duration-200 [@media(hover:hover)]:group-hover:opacity-0" />
        {back && (
          <Media photo={back} sizes={sizes} className="absolute inset-0 size-full object-cover opacity-0 mix-blend-multiply transition-opacity duration-200 [@media(hover:hover)]:group-hover:opacity-100" />
        )}
      </div>
      <h3 className="mt-3 max-md:px-4 text-base font-semibold tracking-normal md:text-lg">{product.name}</h3>
      <p className="tabular-nums max-md:px-4">{rupiah(product.price)}</p>
    </Link>
  )
}
