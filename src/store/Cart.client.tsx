'use client'

import Link from 'next/link'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Media } from '@/components/Media'
import { rupiah } from '@/lib/format'
import type { Product } from '@/types/content'

type Item = { slug: string; color?: string; size?: string; qty: number }
export type Line = Item & { product: Product; colorLabel?: string }
type Cart = { lines: Line[]; total: number; count: number; /** false sampai keranjang tersimpan selesai dibaca */ ready: boolean; add: (item: Omit<Item, 'qty'>) => void; open: () => void }

const KEY = 'mistake-keranjang'
const CartContext = createContext<Cart | null>(null)
const same = (a: Omit<Item, 'qty'>, b: Omit<Item, 'qty'>) => a.slug === b.slug && a.color === b.color && a.size === b.size

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart dipakai di luar CartProvider')
  return cart
}

function read(): Item[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(saved) ? saved.filter((i) => typeof i?.slug === 'string' && Number.isInteger(i?.qty) && i.qty > 0) : []
  } catch {
    return []
  }
}

export const linePhoto = ({ product, color }: Line) => product.photos[product.colors?.find((c) => c.id === color)?.photo ?? 0]

export function CartProvider({ products, children }: { products: Product[]; children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([])
  const [ready, setReady] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => { setItems(read()); setReady(true) }, [])
  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* penyimpanan diblokir: keranjang hanya bertahan selama tab terbuka */ }
  }, [items, ready])

  const lines = items.flatMap<Line>((item) => {
    const product = products.find((p) => p.slug === item.slug)
    // Barang yang tersimpan sebelum ada pilihan ukuran tidak bisa dipesan.
    return product && (!product.sizes || item.size) ? [{ ...item, product, colorLabel: product.colors?.find((c) => c.id === item.color)?.label }] : []
  })
  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0)
  const count = lines.reduce((sum, l) => sum + l.qty, 0)

  const cart: Cart = {
    lines, total, count, ready,
    open: () => dialog.current?.showModal(),
    add: (item) => {
      setItems((old) => old.some((i) => same(i, item)) ? old.map((i) => same(i, item) ? { ...i, qty: i.qty + 1 } : i) : [...old, { ...item, qty: 1 }])
      dialog.current?.showModal()
    },
  }

  const change = (line: Line, by: number) =>
    setItems((old) => old.map((i) => same(i, line) ? { ...i, qty: i.qty + by } : i).filter((i) => i.qty > 0))

  return (
    <CartContext value={cart}>
      {children}
      <dialog
        ref={dialog}
        aria-label="Keranjang"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[28rem] bg-paper text-ink"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-4">
            <h2 className="text-2xl">Keranjang</h2>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Tutup keranjang" className="-mr-3 p-3"><X /></button>
          </div>
          {lines.length === 0 ? (
            <div className="px-5 py-6">
              <p className="mb-6">Belum ada barang di sini.</p>
              <button type="button" onClick={() => dialog.current?.close()} className="btn">Lanjut belanja</button>
            </div>
          ) : (
            <>
              <ul className="flex-1 space-y-5 overflow-y-auto px-5 py-2">
                {lines.map((line) => {
                  return (
                    <li key={`${line.slug}-${line.color}-${line.size}`} className="flex gap-4">
                      <div className="w-24 shrink-0 bg-stage"><Media photo={linePhoto(line)} sizes="96px" className="mix-blend-multiply" /></div>
                      <div className="flex flex-1 flex-col">
                        <p className="font-semibold">{line.product.name}</p>
                        <p className="text-muted">{[line.colorLabel, line.size].filter(Boolean).join(', ')}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="-ml-2.5 flex items-center">
                            <button type="button" onClick={() => change(line, -1)} aria-label={`Kurangi ${line.product.name}`} className="p-2.5"><Minus size={18} /></button>
                            <span className="min-w-6 text-center tabular-nums">{line.qty}</span>
                            <button type="button" onClick={() => change(line, 1)} aria-label={`Tambah ${line.product.name}`} className="p-2.5"><Plus size={18} /></button>
                          </div>
                          <p className="tabular-nums">{rupiah(line.product.price * line.qty)}</p>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <div className="bg-stage px-5 py-5">
                <p className="flex justify-between text-xl font-bold"><span>Total</span><span className="tabular-nums">{rupiah(total)}</span></p>
                <p className="mt-1 text-sm text-muted">Belum termasuk ongkir.</p>
                <Link href="/checkout" onClick={() => dialog.current?.close()} className="btn mt-4 w-full">Checkout</Link>
              </div>
            </>
          )}
        </div>
      </dialog>
    </CartContext>
  )
}

export function CartButton() {
  const { count, open } = useCart()
  return (
    <button type="button" onClick={open} aria-label={`Buka keranjang, ${count} barang`} className="relative p-2 max-xs:px-1.5 md:p-3">
      <ShoppingBag size={22} strokeWidth={1.75} />
      {count > 0 && <span className="absolute top-0 right-0 md:top-1 md:right-0.5 min-w-5 bg-tag px-1 text-center text-xs leading-5 font-bold tabular-nums">{count}</span>}
    </button>
  )
}
