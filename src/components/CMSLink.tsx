import Link from 'next/link'
import { isExternal } from '@/lib/format'

export function CMSLink({ label, link, className }: { label: string; link: string; className?: string }) {
  return isExternal(link)
    ? <a href={link} target="_blank" rel="noreferrer" className={className}>{label}</a>
    : <Link href={link} className={className}>{label}</Link>
}
