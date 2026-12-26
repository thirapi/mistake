import type { ReactNode } from 'react'
import { Page } from '@/components/Page'

/** Semua halaman kecuali checkout, yang sengaja tanpa menu supaya pembeli tidak terpecah perhatiannya. */
export default function MainLayout({ children }: { children: ReactNode }) {
  return <Page>{children}</Page>
}
