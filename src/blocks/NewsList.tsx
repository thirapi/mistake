import Link from 'next/link'
import { NewsCard } from '@/components/NewsCard'
import { getPosts } from '@/lib/content'
import type { Block } from '@/types/content'

export async function NewsList({ title, limit }: Extract<Block, { blockType: 'newsList' }>) {
  // Berita pertama soal koleksi yang sudah tampil penuh di beranda, jadi dilewati.
  const posts = (await getPosts()).slice(1, limit + 1)
  return (
    <section className="wrap py-14 md:py-24">
      <div className="mb-6 flex items-end justify-between gap-4 md:mb-10">
        <h2 className="text-[clamp(1.625rem,7.5vw,2.25rem)] md:text-5xl">{title}</h2>
        <Link href="/news" className="textlink py-2 font-semibold">Semua news</Link>
      </div>
      <div className="grid gap-x-5 gap-y-6 sm:grid-cols-3">
        {posts.map((post, i) => <NewsCard key={post.slug} post={post} row={i > 0} />)}
      </div>
    </section>
  )
}
