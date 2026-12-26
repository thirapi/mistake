import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Media } from '@/components/Media'
import { getProducts } from '@/lib/content'
import { rupiah } from '@/lib/format'
import type { Block } from '@/types/content'

/** Tiga foto tegak memenuhi layar; tiap panel membuka barang yang dipakai. Di ponsel digeser ke samping. */
export async function Campaign({ title, subtitle, panels }: Extract<Block, { blockType: 'campaign' }>) {
  const products = await getProducts()
  return (
    <section className="relative">
      <div className="no-bar flex snap-x snap-mandatory overflow-x-auto sm:grid sm:grid-cols-3 sm:overflow-hidden">
        {panels.map((panel, i) => {
          const product = products.find((p) => p.slug === panel.product)!
          return (
            <Link
              key={panel.product}
              href={`/shop/${product.slug}`}
              className="gate group relative h-[calc(100svh-12rem)] max-h-[46rem] min-h-[26rem] w-[90vw] shrink-0 snap-start overflow-hidden focus-visible:outline-offset-[-6px] sm:h-[calc(100svh-6.25rem)] sm:max-h-[max(46rem,75vw)] sm:min-h-[22rem] sm:w-auto"
              style={{ '--i': i } as CSSProperties}
            >
              <Media photo={panel.photo} sizes="(min-width: 640px) 34vw, 90vw" preload={i === 0} className="size-full object-cover" />
              <span className="absolute top-4 right-4 flex gap-3 bg-paper px-2.5 py-1 text-sm font-semibold transition-colors group-hover:bg-tag">
                {product.name} <span className="tabular-nums">{rupiah(product.price)}</span>
              </span>
            </Link>
          )
        })}
      </div>
      <div className="gate-title pointer-events-none absolute bottom-5 left-4 md:bottom-8 md:left-8">
        <h1 className="strip pb-[0.06em] text-[clamp(3rem,8.6vw,8.5rem)] leading-[1] tracking-[-0.045em]">{title}</h1>
        <p className="strip mt-1.5 py-0.5 text-xl font-bold tracking-[-0.02em] md:mt-2.5 md:py-1 md:text-3xl">{subtitle}</p>
      </div>
    </section>
  )
}
