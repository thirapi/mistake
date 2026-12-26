'use client'

import { useState } from 'react'
import { ProductCard } from '@/components/ProductCard'
import type { Product } from '@/types/content'

const sorts = {
  pilihan: { label: 'Pilihan', compare: undefined },
  termurah: { label: 'Harga terendah', compare: (a: Product, b: Product) => a.price - b.price },
  termahal: { label: 'Harga tertinggi', compare: (a: Product, b: Product) => b.price - a.price },
  nama: { label: 'Nama A–Z', compare: (a: Product, b: Product) => a.name.localeCompare(b.name) },
}

export function SortedProducts({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<keyof typeof sorts>('pilihan')
  const { compare } = sorts[sort]
  const list = compare ? [...products].sort(compare) : products
  return (
    <>
      <div className="mb-6 flex items-end justify-between gap-4 md:mb-10">
        <h1 className="text-5xl md:text-7xl">Shop</h1>
        <label className="flex items-center gap-2">
          <span className="text-muted max-sm:sr-only">Urutkan</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as keyof typeof sorts)} className="h-11 bg-stage px-3 font-semibold">
            {Object.entries(sorts).map(([id, { label }]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
      </div>
      <div className="-mx-4 grid grid-cols-2 gap-x-0.5 gap-y-7 md:mx-0 md:gap-x-5 md:gap-y-12">
        {list.map((p, i) => <ProductCard key={p.slug} product={p} preload={i < 2} />)}
      </div>
    </>
  )
}
