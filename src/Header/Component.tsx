import Link from 'next/link'
import { Logo } from '@/components/Logo'
import { getSite } from '@/lib/content'
import { CartButton } from '@/store/Cart.client'
import { Announcement } from './Announcement.client'
import { Nav } from './Nav.client'

export async function Header() {
  const { header } = await getSite()
  return (
    <>
      {header.announcement && <Announcement {...header.announcement} />}
      <header className="sticky top-0 z-30 bg-paper">
        <div className="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center">
          <Nav menu={header.menu} />
          <Link href="/" aria-label="Mistake, ke beranda" className="py-2"><Logo className="h-11 w-auto" /></Link>
          <CartButton />
        </div>
      </header>
    </>
  )
}
