import Link from 'next/link'
import { cn } from '@/lib/cn'
import { tanggal } from '@/lib/format'
import type { Post } from '@/types/content'
import { Media } from './Media'

/** lead: kartu utama di halaman News, foto dan teks berdampingan. row: di ponsel jadi baris dengan foto kecil. */
export function NewsCard({ post, lead, row }: { post: Post; lead?: boolean; row?: boolean }) {
  return (
    <Link href={`/news/${post.slug}`} className={cn('group block', lead && 'lg:grid lg:grid-cols-12 lg:items-end lg:gap-8', row && 'max-sm:flex max-sm:gap-4')}>
      <div className={cn('aspect-4/3 overflow-hidden bg-stage', !row && 'max-sm:-mx-4', lead && 'lg:col-span-8', row && 'max-sm:aspect-square max-sm:w-32 max-sm:shrink-0 max-sm:self-start')}>
        <Media photo={post.cover} sizes={lead ? '(min-width: 1024px) 66vw, 100vw' : row ? '(min-width: 640px) 50vw, 128px' : '(min-width: 640px) 50vw, 100vw'} preload={lead} className="size-full object-cover" />
      </div>
      <div className={cn('mt-4', lead && 'lg:col-span-4 lg:mt-0', row && 'max-sm:mt-0')}>
        <h3 className={cn('text-3xl decoration-2 sm:text-2xl underline-offset-4 group-hover:underline', lead && 'md:text-5xl', row && 'max-sm:text-xl')}>{post.title}</h3>
        <p className="mt-2 max-w-[32rem] max-sm:leading-snug">{post.excerpt}</p>
        <time dateTime={post.date} className="mt-1 block text-muted">{tanggal(post.date)}</time>
      </div>
    </Link>
  )
}
