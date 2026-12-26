'use client'

import { Search as SearchIcon, X } from 'lucide-react'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { Media } from '@/components/Media'
import { rupiah } from '@/lib/format'
import type { Photo, Product } from '@/types/content'

export type NewsHit = { slug: string; title: string; cover: Photo }

const words = (text: string) => text.toLowerCase().normalize('NFKD').split(/[^a-z0-9]+/).filter(Boolean)
/** Setiap kata yang diketik harus menjadi awal salah satu kata di teks. */
const matches = (query: string[], text: string) => { const all = words(text); return query.every((q) => all.some((w) => w.startsWith(q))) }

export function Search({ products, news }: { products: Product[]; news: NewsHit[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const results = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const q = words(query)
  const close = () => dialog.current?.close()

  const main = (p: Product) => [p.name, p.collection, ...(p.keywords ?? []), ...(p.colors ?? []).map((c) => c.label)].join(' ')
  const strong = products.filter((p) => matches(q, main(p)))
  const foundProducts = [...strong, ...products.filter((p) => !strong.includes(p) && matches(q, `${main(p)} ${p.description}`))]
  const foundNews = q.length ? news.filter((n) => matches(q, n.title)) : []
  const none = !foundProducts.length && !foundNews.length

  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} aria-label="Cari" className="p-2 max-xs:px-1.5 md:p-3"><SearchIcon size={22} strokeWidth={1.75} /></button>
      <dialog
        ref={dialog}
        aria-label="Cari"
        onClose={() => setQuery('')}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="search fixed inset-x-0 top-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-paper text-ink md:h-auto md:max-h-[85dvh]"
      >
        <div className="wrap pb-8 md:pb-12">
          <form
            role="search"
            className="sticky top-0 z-10 -mx-4 flex items-center gap-2 bg-paper px-4 pt-3 pb-4 md:mx-0 md:px-0 md:pt-6"
            // Enter menutup papan ketik ponsel dan memindahkan fokus ke hasil pertama.
            onSubmit={(e) => { e.preventDefault(); results.current?.querySelector('a')?.focus() }}
          >
            <input
              autoFocus
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              aria-label="Cari produk atau berita"
              placeholder="Cari produk"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-14 min-w-0 flex-1 border-b-2 border-ink bg-transparent text-3xl font-bold tracking-[-0.03em] outline-none placeholder:text-muted md:h-20 md:text-5xl"
            />
            <button type="button" onClick={close} aria-label="Tutup pencarian" className="-mr-3 p-3"><X /></button>
          </form>
          <p role="status" className={none ? 'py-4 text-lg' : 'sr-only'}>
            {none ? `Tidak ada hasil untuk “${query.trim()}”.` : q.length ? `${foundProducts.length + foundNews.length} hasil` : ''}
          </p>
          <div ref={results}>
            {none && <Link href="/shop" onClick={close} className="btn">Lihat semua produk</Link>}
            {foundProducts.length > 0 && (
              <ul className="grid gap-x-5 gap-y-2 md:grid-cols-4">
                {foundProducts.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/shop/${p.slug}`} onClick={close} className="group flex items-center gap-4 md:block">
                      <span className="block aspect-4/5 w-20 shrink-0 bg-stage md:w-full"><Media photo={p.photos[0]} sizes="(min-width: 768px) 24vw, 80px" className="size-full object-cover mix-blend-multiply" /></span>
                      <span className="block md:mt-3">
                        <span className="block text-lg font-semibold underline-offset-4 group-hover:underline">{p.name}</span>
                        <span className="block tabular-nums">{rupiah(p.price)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {foundNews.length > 0 && (
              <section className={foundProducts.length ? 'mt-10' : ''}>
                <h2 className="text-2xl">News</h2>
                <ul className="mt-3">
                  {foundNews.map((n) => (
                    <li key={n.slug}>
                      <Link href={`/news/${n.slug}`} onClick={close} className="flex items-center gap-4 py-2 text-lg font-semibold underline-offset-4 hover:underline">
                        <Media photo={n.cover} sizes="80px" className="aspect-square w-20 shrink-0 object-cover" />{n.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}
