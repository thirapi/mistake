import type { Metadata } from 'next'
import { NewsCard } from '@/components/NewsCard'
import { getPosts } from '@/lib/content'

export const metadata: Metadata = { title: 'News' }

export default async function NewsPage() {
  const [first, ...rest] = await getPosts()
  return (
    <div className="wrap pt-8 pb-20 md:pt-12 md:pb-28">
      <h1 className="mb-6 text-5xl md:mb-10 md:text-7xl">News</h1>
      <NewsCard post={first} lead />
      <div className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-3 sm:gap-y-12 md:mt-16">
        {rest.map((post) => <NewsCard key={post.slug} post={post} row />)}
      </div>
    </div>
  )
}
