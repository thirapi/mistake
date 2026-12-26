import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import { NewsCard } from '@/components/NewsCard'
import { getPost, getPosts } from '@/lib/content'
import { tanggal } from '@/lib/format'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  return { title: post?.title, description: post?.excerpt }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  const others = (await getPosts()).filter((p) => p.slug !== slug).slice(0, 2)
  const photos = [post.cover, ...(post.photos ?? [])]
  return (
    <div className="wrap pt-8 pb-20 md:pt-12 md:pb-28">
      <article className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <h1 className="text-4xl md:text-6xl">{post.title}</h1>
          <time dateTime={post.date} className="mt-4 block text-muted">{tanggal(post.date)}</time>
          <div className="mt-6 max-w-[34rem] space-y-4 text-lg">
            {post.body.map((text) => <p key={text}>{text}</p>)}
          </div>
          {post.list && (
            <div className="mt-8 max-w-[26rem]">
              <h2 className="mb-3 text-lg tracking-normal">{post.list.heading}</h2>
              <dl className="space-y-2">
                {post.list.rows.map(([name, price]) => (
                  <div key={name} className="flex justify-between gap-4"><dt>{name}</dt><dd className="tabular-nums">{price}</dd></div>
                ))}
              </dl>
            </div>
          )}
          {post.cta && <CMSLink {...post.cta} className="btn mt-8" />}
        </div>
        <div className="space-y-3 md:space-y-5 lg:col-span-7">
          {photos.map((photo, i) => <Media key={photo.src} photo={photo} sizes="(min-width: 1024px) 58vw, 100vw" preload={i === 0} />)}
        </div>
      </article>
      <h2 className="mt-20 mb-6 text-3xl md:mt-28 md:mb-8 md:text-4xl">News lainnya</h2>
      <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2">
        {others.map((p) => <NewsCard key={p.slug} post={p} />)}
      </div>
    </div>
  )
}
