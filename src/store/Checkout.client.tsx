'use client'

import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { fieldBox } from '@/components/field'
import { Media } from '@/components/Media'
import { cn } from '@/lib/cn'
import { rupiah } from '@/lib/format'
import type { Site } from '@/types/content'
import { linePhoto, useCart } from './Cart.client'
import { DmOrder } from './DmOrder.client'

const empty = { nama: '', telepon: '', email: '', wilayah: '', alamat: '', catatan: '' }
type Data = typeof empty
type Errors = Partial<Record<keyof Data, string>>

function validate(d: Data): Errors {
  const e: Errors = {}
  if (!d.nama.trim()) e.nama = 'Isi nama penerima.'
  if (!/^(\+?62|0)8\d{7,11}$/.test(d.telepon.replace(/[\s-]/g, ''))) e.telepon = 'Isi nomor HP yang benar, contoh 0812 3456 7890.'
  if (d.email.trim() && !/^\S+@\S+\.\S+$/.test(d.email.trim())) e.email = 'Alamat email belum lengkap.'
  if (!d.wilayah.trim()) e.wilayah = 'Isi kecamatan dan kota.'
  if (!d.alamat.trim()) e.alamat = 'Isi alamat lengkap.'
  return e
}

export function Checkout({ order, checkout }: Pick<Site, 'order' | 'checkout'>) {
  const { lines, total, count, ready } = useCart()
  const [data, setData] = useState(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [payment, setPayment] = useState(checkout.payments[0].id)
  const [showItems, setShowItems] = useState(false)
  const [done, setDone] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const doneTitle = useRef<HTMLHeadingElement>(null)

  useEffect(() => { if (done) { scrollTo({ top: 0, behavior: 'instant' }); doneTitle.current?.focus({ preventScroll: true }) } }, [done])

  if (!ready) return <div className="min-h-[70vh]" />
  if (!lines.length) {
    return (
      <div className="wrap flex min-h-[70vh] flex-col items-start justify-center gap-6">
        <h1 className="text-5xl md:text-7xl">Keranjangmu masih kosong</h1>
        <Link href="/shop" className="btn">Ke Shop</Link>
      </div>
    )
  }

  const paymentLabel = checkout.payments.find((p) => p.id === payment)!.label
  const addressReady = Boolean(data.wilayah.trim() && data.alamat.trim())

  if (done) {
    const text = [
      'Halo Mistake, mau pesan:',
      ...lines.map((l) => `${l.qty}x ${[l.product.name, l.colorLabel, l.size].filter(Boolean).join(', ')}, ${rupiah(l.product.price * l.qty)}`),
      `Total ${rupiah(total)}, belum termasuk ongkir`,
      '',
      `Nama: ${data.nama}`, `HP: ${data.telepon}`, ...(data.email.trim() ? [`Email: ${data.email}`] : []), `Alamat: ${data.alamat}, ${data.wilayah}`, `Pembayaran: ${paymentLabel}`,
      ...(data.catatan.trim() ? [`Catatan: ${data.catatan}`] : []),
    ].join('\n')
    return (
      <div className="wrap max-w-[40rem] pt-10 pb-20 md:pt-20">
        <h1 ref={doneTitle} tabIndex={-1} className="text-5xl outline-none md:text-6xl">Pesanan belum terkirim</h1>
        <p className="mt-5 text-lg">Checkout ini masih pratinjau, jadi belum ada yang dipesan atau dibayar. Untuk memesan sekarang, kirim rinciannya lewat DM Mistake.</p>
        <div className="mt-8"><DmOrder text={text} url={order.instagram} /></div>
        <button type="button" onClick={() => setDone(false)} className="btn-line mt-3 w-full">Ubah data</button>
      </div>
    )
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(data)
    setErrors(found)
    const first = (Object.keys(empty) as (keyof Data)[]).find((k) => found[k])
    if (first) form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus()
    else setDone(true)
  }

  const field = (name: keyof Data) => ({
    id: name,
    name,
    value: data[name],
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-salah` : undefined,
    onChange: (e: { target: { value: string } }) => { setData({ ...data, [name]: e.target.value }); if (errors[name]) setErrors({ ...errors, [name]: undefined }) },
  })
  const label = (name: keyof Data, text: string, optional?: boolean) => (
    <label htmlFor={name} className="mb-1.5 block font-semibold">{text}{optional && <span className="font-normal text-muted"> (opsional)</span>}</label>
  )
  const error = (name: keyof Data) => errors[name] && <p id={`${name}-salah`} className="mt-1.5 text-sm text-[#c2185b]">{errors[name]}</p>

  return (
    <form ref={form} noValidate onSubmit={submit} className="wrap max-w-[76rem] pt-4 pb-10 lg:grid lg:grid-cols-[1fr_25rem] lg:gap-16 lg:pt-10 lg:pb-24 max-lg:flex max-lg:flex-col">
      <div className="max-lg:contents">
        <div className="max-lg:order-1">
          <h1 className="text-5xl md:text-6xl">Checkout</h1>
          <p className="mt-4 bg-tag px-3 py-2">Pratinjau. Checkout ini belum aktif dan data yang kamu isi tidak disimpan.</p>
        </div>

        <div className="mt-10 max-lg:order-3">
          <div className="flex flex-wrap items-center justify-between gap-x-6">
            <h2 className="text-2xl md:text-3xl">Alamat pengiriman</h2>
            <Link href="/login" className="textlink flex min-h-11 items-center">Punya akun? Masuk</Link>
          </div>
          <div className="mt-3 grid gap-5 sm:grid-cols-2">
            <div>{label('nama', 'Nama penerima')}<input {...field('nama')} autoComplete="name" className={cn(fieldBox, 'h-12')} />{error('nama')}</div>
            <div>{label('telepon', 'Nomor HP')}<input {...field('telepon')} type="tel" inputMode="tel" autoComplete="tel" className={cn(fieldBox, 'h-12')} />{error('telepon')}</div>
            <div className="sm:col-span-2">{label('email', 'Email', true)}<input {...field('email')} type="email" inputMode="email" autoComplete="email" className={cn(fieldBox, 'h-12')} />{error('email')}</div>
            <div className="sm:col-span-2">{label('wilayah', 'Kecamatan dan kota')}<input {...field('wilayah')} autoComplete="address-level2" className={cn(fieldBox, 'h-12')} />{error('wilayah')}</div>
            <div className="sm:col-span-2">{label('alamat', 'Alamat lengkap')}<textarea {...field('alamat')} rows={3} maxLength={250} autoComplete="street-address" className={cn(fieldBox, 'block resize-none py-3')} />{error('alamat')}</div>
            <div className="sm:col-span-2">{label('catatan', 'Catatan', true)}<input {...field('catatan')} maxLength={150} className={cn(fieldBox, 'h-12')} /></div>
          </div>

          <h2 className="mt-12 text-2xl md:text-3xl">Pengiriman</h2>
          <p className={cn('mt-4 px-4 py-4', addressReady ? 'border border-ink' : 'bg-stage text-muted')}>
            {addressReady ? 'Ongkir dihitung Mistake sesuai alamatmu.' : 'Isi alamat dulu untuk melihat pengiriman.'}
          </p>

          <fieldset className="mt-12">
            <legend className="text-2xl font-bold tracking-[-0.03em] md:text-3xl">Pembayaran</legend>
            <div className="mt-4 space-y-2">
              {checkout.payments.map((p) => (
                <label key={p.id} className="flex min-h-14 cursor-pointer items-center gap-3 border border-line px-4 font-semibold has-checked:border-ink has-focus-visible:ring-2 has-focus-visible:ring-ink">
                  <input type="radio" name="pembayaran" value={p.id} checked={payment === p.id} onChange={() => setPayment(p.id)} className="peer sr-only" />
                  <span aria-hidden="true" className="size-5 rounded-full border border-ink peer-checked:border-[6px]" />
                  {p.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <aside aria-label="Ringkasan pesanan" className="max-lg:contents lg:sticky lg:top-8 lg:self-start">
        <div className="mt-6 bg-stage px-4 max-lg:order-2 lg:mt-0 lg:px-6 lg:pt-6">
          <button type="button" onClick={() => setShowItems(!showItems)} aria-expanded={showItems} className="flex min-h-14 w-full items-center gap-2 font-semibold lg:hidden">
            {count} barang <ChevronDown size={20} aria-hidden="true" className={cn('transition-transform duration-200', showItems && 'rotate-180')} />
            <span className="ml-auto tabular-nums">{rupiah(total)}</span>
          </button>
          <ul className={cn('space-y-4 pb-5', !showItems && 'max-lg:hidden')}>
            {lines.map((l) => (
              <li key={`${l.slug}-${l.color}-${l.size}`} className="flex gap-4">
                <Media photo={linePhoto(l)} sizes="64px" className="w-16 shrink-0 self-start mix-blend-multiply" />
                <div className="flex-1">
                  <p className="font-semibold">{l.product.name}</p>
                  <p className="text-muted">{[l.colorLabel, l.size, `${l.qty} buah`].filter(Boolean).join(', ')}</p>
                </div>
                <p className="tabular-nums">{rupiah(l.product.price * l.qty)}</p>
              </li>
            ))}
          </ul>
        </div>
        <dl className="mt-10 space-y-2 max-lg:order-4 lg:mt-0 lg:bg-stage lg:px-6 lg:pb-6">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{rupiah(total)}</dd></div>
          <div className="flex justify-between"><dt>Ongkir</dt><dd className="text-muted">Menyusul</dd></div>
          <div className="flex justify-between pt-2 text-xl font-bold"><dt>Total</dt><dd className="tabular-nums">{rupiah(total)}</dd></div>
        </dl>
        <div className="sticky bottom-0 -mx-4 bg-paper px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] max-lg:order-5 md:max-lg:-mx-8 md:max-lg:px-8 lg:static lg:mx-0 lg:px-0">
          <button type="submit" className="btn w-full">Pesan sekarang</button>
        </div>
      </aside>
    </form>
  )
}
