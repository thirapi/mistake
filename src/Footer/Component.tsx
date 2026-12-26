import { CMSLink } from '@/components/CMSLink'
import { Logo } from '@/components/Logo'
import { SocialIcon } from '@/components/SocialIcon'
import { getSite } from '@/lib/content'

export async function Footer() {
  const { footer, name } = await getSite()
  const link = 'py-2 text-lg font-semibold hover:underline underline-offset-4'
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap flex flex-col gap-12 py-12 md:flex-row md:items-end md:justify-between md:py-16">
        <Logo className="w-48 md:w-80" />
        <div className="flex gap-16 md:gap-24">
          <ul>{footer.menu.map((l) => <li key={l.link}><CMSLink {...l} className={`${link} inline-block`} /></li>)}</ul>
          <ul>
            {footer.social.map((l) => (
              <li key={l.link}>
                <a href={l.link} target="_blank" rel="noreferrer" className={`${link} inline-flex items-center gap-3`}>
                  <SocialIcon name={l.label} className="size-5" />{l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="wrap pb-8 text-sm">© 2026 {name}</p>
    </footer>
  )
}
