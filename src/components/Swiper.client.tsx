'use client'

import { Children, useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Props = { children: ReactNode; className: string; /** kelas untuk garis penanda, termasuk kapan disembunyikan */ bars: string }

/** Foto digeser satu layar penuh dengan garis penanda seperti Instagram Stories. */
export function Swiper({ children, className, bars }: Props) {
  const [active, setActive] = useState(0)
  const slides = Children.toArray(children)
  return (
    <div className="relative">
      <div className={cn('no-bar flex snap-x snap-mandatory overflow-x-auto', className)} onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {slides}
      </div>
      {slides.length > 1 && (
        <div aria-hidden="true" className={cn('pointer-events-none absolute inset-x-4 flex gap-1.5', bars)}>
          {slides.map((_, i) => <span key={i} className={cn('h-[3px] flex-1 bg-current transition-opacity', i !== active && 'opacity-45')} />)}
        </div>
      )}
    </div>
  )
}
