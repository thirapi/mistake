import type { ReactNode } from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'

export const Page = ({ children }: { children: ReactNode }) => (
  <>
    <Header />
    <main id="isi">{children}</main>
    <Footer />
  </>
)
