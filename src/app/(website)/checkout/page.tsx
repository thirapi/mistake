import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Logo } from '@/components/Logo'
import { getSite } from '@/lib/content'
import { Checkout } from '@/store/Checkout.client'

export const metadata: Metadata = { title: 'Checkout', robots: { index: false } }

export default async function CheckoutPage() {
  const { order, checkout } = await getSite()
  return (
    <>
      <header className="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center">
        <Link href="/shop" className="-ml-2 flex min-h-11 items-center gap-2 justify-self-start px-2 font-semibold underline-offset-4 hover:underline"><ArrowLeft size={20} aria-hidden="true" />Shop</Link>
        <Link href="/" aria-label="Mistake, ke beranda" className="py-2"><Logo small className="h-9 w-auto md:h-10" /></Link>
      </header>
      <main id="isi"><Checkout order={order} checkout={checkout} /></main>
    </>
  )
}
