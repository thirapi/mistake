import type { Metadata } from 'next'
import { Media } from '@/components/Media'
import { getLoginPhoto } from '@/lib/content'
import { Login } from '@/store/Login.client'

export const metadata: Metadata = { title: 'Masuk', robots: { index: false } }

export default async function LoginPage() {
  return (
    <div className="md:grid md:grid-cols-2">
      <Media photo={await getLoginPhoto()} sizes="50vw" className="hidden h-full max-h-[calc(100dvh-4rem)] min-h-[44rem] w-full object-cover md:block" />
      <Login />
    </div>
  )
}
