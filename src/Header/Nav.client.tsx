'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Link as MenuLink } from '@/types/content'

export function Nav({ menu }: { menu: MenuLink[] }) {
  const path = usePathname()
  return (
    <nav aria-label="Utama" className="-ml-2 flex xs:gap-1 md:gap-3">
      {menu.map(({ label, link }) => {
        const active = link === '/' ? path === '/' : path.startsWith(link)
        // Di ponsel logo sudah menuju beranda.
        return (
          <Link key={link} href={link} aria-current={active ? 'page' : undefined} className={`px-2 py-2.5 font-semibold underline-offset-4 hover:underline aria-[current]:underline aria-[current]:decoration-2 ${link === '/' ? 'hidden md:block' : ''}`}>
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
