import { CMSLink } from '@/components/CMSLink'
import { Logo } from '@/components/Logo'
import { getSite } from '@/lib/content'

export async function Footer() {
  const { footer, name } = await getSite()
  const link = 'inline-block py-1.5 text-lg font-semibold hover:underline underline-offset-4'
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap flex flex-col gap-12 py-12 md:flex-row md:items-end md:justify-between md:py-16">
        <Logo className="w-48 md:w-80" />
        <div className="flex gap-16 md:gap-24">
          <ul>{footer.menu.map((l) => <li key={l.link}><CMSLink {...l} className={link} /></li>)}</ul>
          <ul>{footer.social.map((l) => <li key={l.link}><CMSLink {...l} className={link} /></li>)}</ul>
        </div>
      </div>
      <p className="wrap pb-8 text-sm">© 2026 {name}</p>
    </footer>
  )
}
