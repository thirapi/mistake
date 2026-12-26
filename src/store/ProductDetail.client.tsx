'use client'

import { useRef, useState } from 'react'
import { Media } from '@/components/Media'
import { Swiper } from '@/components/Swiper.client'
import { rupiah } from '@/lib/format'
import type { Product } from '@/types/content'
import { useCart } from './Cart.client'

const option = 'min-h-11 min-w-14 border border-ink px-4 font-semibold aria-pressed:bg-ink aria-pressed:text-paper'

export function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart()
  const [color, setColor] = useState(product.colors?.[0])
  const [size, setSize] = useState<string>()
  const sizes = useRef<HTMLFieldSetElement>(null)
  const missingSize = Boolean(product.sizes?.length) && !size

  const submit = () => {
    if (!missingSize) return add({ slug: product.slug, color: color?.id, size })
    // Di ponsel pilihan ukuran bisa berada di bawah layar.
    sizes.current?.scrollIntoView({ block: 'center' })
    sizes.current?.querySelector('button')?.focus({ preventScroll: true })
  }

  // Warna yang dipilih selalu tampil paling depan.
  const shots = color ? [product.photos[color.photo], ...product.photos.filter((_, i) => i !== color.photo)] : product.photos
  const photos = [...shots.map((photo) => ({ photo, worn: false })), ...product.worn.map((photo) => ({ photo, worn: true }))]

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-4">
      <div className="lg:col-span-8 lg:self-start">
        <Swiper key={color?.id} bars="bottom-3 text-ink lg:hidden" className="lg:grid lg:grid-cols-2 lg:gap-3">
        {photos.map(({ photo, worn }, i) => (
          <div key={photo.src} className={`h-[clamp(14rem,100svh-16rem,125vw)] w-full shrink-0 snap-start overflow-hidden bg-stage lg:aspect-4/5 lg:h-auto lg:w-auto ${photos.length % 2 && i === 0 ? 'lg:col-span-2' : ''}`}>
            <Media photo={photo} sizes="(min-width: 1024px) 34vw, 100vw" preload={i === 0} className={`size-full ${worn ? 'object-cover' : 'object-contain mix-blend-multiply'}`} />
          </div>
        ))}
        </Swiper>
      </div>
      <div className="px-4 pt-5 md:px-8 lg:sticky lg:top-20 lg:col-span-4 lg:self-start lg:px-0 lg:pt-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 lg:block">
          <h1 className="text-[clamp(1.5rem,6.6vw,2.25rem)] lg:text-5xl">{product.name}</h1>
          <p className="text-xl tabular-nums lg:mt-2 lg:text-2xl">{rupiah(product.price)}</p>
        </div>
        <p className="mt-3 max-w-[32rem] text-lg lg:mt-5">{product.description}</p>
        {product.colors && (
          <fieldset className="mt-6">
            <legend className="mb-2 font-semibold">Warna</legend>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => <button key={c.id} type="button" aria-pressed={c.id === color?.id} onClick={() => setColor(c)} className={option}>{c.label}</button>)}
            </div>
          </fieldset>
        )}
        {product.sizes?.length ? (
          <fieldset ref={sizes} className="mt-6">
            <legend className="mb-2 font-semibold">Ukuran</legend>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)} className={option}>{s}</button>)}
            </div>
          </fieldset>
        ) : null}
        <div className="sticky bottom-0 z-10 -mx-4 mt-3 bg-paper px-4 py-3 md:-mx-8 md:px-8 lg:static lg:mx-0 lg:p-0 lg:pt-3">
          <button type="button" onClick={submit} className="btn w-full max-w-[32rem]">
            {missingSize ? 'Pilih ukuran' : 'Masukkan keranjang'}
          </button>
        </div>
        <ul className="mt-6 max-w-[32rem] list-disc space-y-1.5 pl-5 marker:text-tag">
          {product.details.map((d) => <li key={d}>{d}</li>)}
        </ul>
      </div>
    </div>
  )
}
