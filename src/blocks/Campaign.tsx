import Link from 'next/link'
import type { CSSProperties } from 'react'
import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { getProducts } from '@/lib/content'
import { rupiah } from '@/lib/format'
import type { Block } from '@/types/content'

/** Tiga foto tegak memenuhi layar; tiap panel membuka barang yang dipakai. Di ponsel digeser ke samping. */
export async function Campaign({ title, subtitle, cta, panels }: Extract<Block, { blockType: 'campaign' }>) {
  const products = await getProducts()
  return (
    <section>
      <div className="relative">
        <div className="no-bar flex snap-x snap-mandatory overflow-x-auto md:grid md:grid-cols-3 md:overflow-hidden">
          {panels.map((panel, i) => {
            const product = products.find((p) => p.slug === panel.product)!
            return (
              <Link
                key={panel.product}
                href={`/shop/${product.slug}`}
                className="gate group relative h-[calc(100svh-13.5rem)] max-h-[46rem] min-h-[26rem] w-[90vw] shrink-0 snap-start overflow-hidden focus-visible:outline-offset-[-6px] md:h-[calc(100svh-6.25rem)] md:max-h-[64rem] md:min-h-[36rem] md:w-auto"
                style={{ '--i': i } as CSSProperties}
              >
                <Media photo={panel.photo} sizes="(min-width: 768px) 34vw, 90vw" preload={i === 0} className="size-full object-cover" />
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
      </div>
      <div className="px-4 pt-4 md:hidden"><CMSLink {...cta} className="btn w-full" /></div>
    </section>
  )
}
