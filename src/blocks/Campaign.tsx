import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Media } from '@/components/Media'
import { Swiper } from '@/components/Swiper.client'
import { getProducts } from '@/lib/content'
import { rupiah } from '@/lib/format'
import type { Block } from '@/types/content'

/** Tiga foto tegak memenuhi layar; tiap panel membuka barang yang dipakai.
 * Di ponsel digeser ke samping. Di desktop panel yang ditunjuk terbuka seperti gerbang lipat: lebar fotonya tetap,
 * jadi yang tertutup ikut terlihat dan foto tidak membesar. 41.2vw = lebar panel terbuka (1.4 dari 3.4).
 * Sengaja sabar, karena kursor hampir selalu berada di hero: ada jeda sebelum terbuka, keterangan menyusul,
 * dan baru aktif sesudah animasi pembuka (.gates di globals.css). */
export async function Campaign({ title, subtitle, panels }: Extract<Block, { blockType: 'campaign' }>) {
  const products = await getProducts()
  return (
    <section className="gates relative">
      <Swiper bars="top-3 text-paper drop-shadow-[0_0_2px_rgb(0_0_0/0.7)] sm:hidden" className="sm:overflow-hidden">
        {panels.map((panel, i) => {
          const product = products.find((p) => p.slug === panel.product)!
          return (
            <Link
              key={panel.product}
              href={`/shop/${product.slug}`}
              className="gate group relative h-[calc(100svh-10.5rem)] max-h-[54rem] min-h-[26rem] w-full shrink-0 snap-start overflow-hidden focus-visible:outline-offset-[-6px] sm:h-[calc(100svh-6.25rem)] sm:max-h-[max(46rem,75vw)] sm:min-h-[22rem] sm:w-auto sm:min-w-0 sm:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:delay-150 lg:ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:hover:grow-(--open) lg:focus-visible:grow-(--open) motion-reduce:transition-none"
              style={{ '--i': i } as CSSProperties}
            >
              <Media photo={panel.photo} sizes="(min-width: 1024px) 42vw, (min-width: 640px) 34vw, 100vw" preload={i === 0} className="size-full object-cover lg:absolute lg:left-1/2 lg:w-[41.2vw] lg:max-w-none lg:-translate-x-1/2" />
              <span className="absolute top-8 right-4 sm:top-4 flex gap-3 bg-paper px-2.5 py-1 text-sm font-semibold transition-colors group-hover:bg-tag group-focus-visible:bg-tag">
                {product.name} <span className="tabular-nums">{rupiah(product.price)}</span>
              </span>
              <span className="absolute top-12 right-4 hidden w-72 bg-paper px-2.5 py-2 text-sm transition-[clip-path] duration-300 [clip-path:inset(0_0_100%_0)] group-hover:delay-600 group-hover:[clip-path:var(--info)] group-focus-visible:[clip-path:var(--info)] motion-reduce:transition-none lg:block">
                {product.description}
              </span>
            </Link>
          )
        })}
      </Swiper>
      <div className="gate-title pointer-events-none absolute bottom-5 left-4 md:bottom-8 md:left-8">
        <h1 className="strip pb-[0.06em] text-[clamp(2.25rem,11.5vw,3.5rem)] sm:text-[clamp(2.5rem,5.6vw,5.5rem)] leading-[1] tracking-[-0.045em]">{title}</h1>
        <p className="strip mt-1.5 py-0.5 text-xl font-bold tracking-[-0.02em] md:mt-2.5 md:py-1 md:text-3xl">{subtitle}</p>
      </div>
    </section>
  )
}
