'use client'

import { useState } from 'react'
import { Media } from '@/components/Media'
import { rupiah } from '@/lib/format'
import type { Product } from '@/types/content'
import { useCart } from './Cart.client'

const option = 'min-h-11 min-w-14 border border-ink px-4 font-semibold aria-pressed:bg-ink aria-pressed:text-paper'

export function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart()
  const [color, setColor] = useState(product.colors?.[0])
  const [size, setSize] = useState<string>()
  const missingSize = Boolean(product.sizes?.length) && !size

  // Warna yang dipilih selalu tampil paling depan.
  const shots = color ? [product.photos[color.photo], ...product.photos.filter((_, i) => i !== color.photo)] : product.photos
  const photos = [...shots.map((photo) => ({ photo, worn: false })), ...product.worn.map((photo) => ({ photo, worn: true }))]

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-4">
      <div key={color?.id} className="no-bar flex snap-x snap-mandatory gap-1 overflow-x-auto lg:col-span-8 lg:grid lg:grid-cols-2 lg:gap-3 lg:self-start">
        {photos.map(({ photo, worn }, i) => (
          <div key={photo.src} className={`h-[clamp(14rem,100svh-19.5rem,110vw)] w-[88vw] shrink-0 snap-start overflow-hidden bg-stage md:w-[60vw] lg:aspect-4/5 lg:h-auto lg:w-auto ${photos.length % 2 && i === 0 ? 'lg:col-span-2' : ''}`}>
            <Media photo={photo} sizes="(min-width: 1024px) 34vw, 88vw" preload={i === 0} className={`size-full ${worn ? 'object-cover' : 'object-contain mix-blend-multiply'}`} />
          </div>
        ))}
      </div>
      <div className="px-4 pt-6 md:px-8 lg:sticky lg:top-20 lg:col-span-4 lg:self-start lg:px-0 lg:pt-2">
        <h1 className="text-4xl md:text-5xl">{product.name}</h1>
        <p className="mt-2 text-2xl tabular-nums">{rupiah(product.price)}</p>
        <p className="mt-5 max-w-[32rem] text-lg">{product.description}</p>
        {product.colors && (
          <fieldset className="mt-6">
            <legend className="mb-2 font-semibold">Warna</legend>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => <button key={c.id} type="button" aria-pressed={c.id === color?.id} onClick={() => setColor(c)} className={option}>{c.label}</button>)}
            </div>
          </fieldset>
        )}
        {product.sizes?.length ? (
          <fieldset className="mt-6">
            <legend className="mb-2 font-semibold">Ukuran</legend>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => <button key={s} type="button" aria-pressed={s === size} onClick={() => setSize(s)} className={option}>{s}</button>)}
            </div>
          </fieldset>
        ) : product.needsSize && <p className="mt-6">Tulis ukuranmu di DM saat memesan, nanti stoknya dicek Mistake.</p>}
        <div className="sticky bottom-0 z-10 -mx-4 mt-3 bg-paper px-4 py-3 md:-mx-8 md:px-8 lg:static lg:mx-0 lg:p-0 lg:pt-3">
          <button type="button" disabled={missingSize} onClick={() => add({ slug: product.slug, color: color?.id, size })} className="btn w-full max-w-[32rem]">
            {missingSize ? 'Pilih ukuran dulu' : 'Masukkan keranjang'}
          </button>
        </div>
        <p className="mt-1 max-w-[32rem] text-sm text-muted lg:mt-3">Pesanan dikirim lewat DM Instagram Mistake.</p>
        <ul className="mt-6 max-w-[32rem] list-disc space-y-1.5 pl-5 marker:text-tag">
          {product.details.map((d) => <li key={d}>{d}</li>)}
        </ul>
      </div>
    </div>
  )
}
