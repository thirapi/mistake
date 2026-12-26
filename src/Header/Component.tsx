import { User } from 'lucide-react'
import Link from 'next/link'
import { Logo } from '@/components/Logo'
import { getPosts, getProducts, getSite } from '@/lib/content'
import { CartButton } from '@/store/Cart.client'
import { Announcement } from './Announcement.client'
import { Nav } from './Nav.client'
import { Search } from './Search.client'

export async function Header() {
  const [{ header }, products, posts] = await Promise.all([getSite(), getProducts(), getPosts()])
  return (
    <>
      {header.announcement && <Announcement {...header.announcement} />}
      <header className="sticky top-0 z-30 bg-paper">
        <div className="wrap flex h-14 items-center md:grid md:h-16 md:grid-cols-[1fr_auto_1fr]">
          <Nav menu={header.menu} />
          <Link href="/" aria-label="Mistake, ke beranda" className="py-2 max-md:order-first"><Logo small className="h-auto w-[clamp(5rem,27vw,7.5rem)] md:h-10 md:w-auto" /></Link>
          <div className="-mr-2 flex justify-self-end md:-mr-3">
            <Search products={products} news={posts.map(({ slug, title, cover }) => ({ slug, title, cover }))} />
            <Link href="/login" aria-label="Masuk ke akun" className="p-2 max-xs:px-1.5 md:p-3"><User size={22} strokeWidth={1.75} /></Link>
            <CartButton />
          </div>
        </div>
      </header>
    </>
  )
}
