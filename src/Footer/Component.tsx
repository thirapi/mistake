import { CMSLink } from '@/components/CMSLink'
import { Logo } from '@/components/Logo'
import { SocialIcon } from '@/components/SocialIcon'
import { getSite } from '@/lib/content'

export async function Footer() {
  const { footer, name } = await getSite()
  const link = 'py-2 text-lg font-semibold hover:underline underline-offset-4'
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap flex flex-col-reverse gap-10 pt-10 pb-8 md:flex-row md:items-end md:justify-between md:py-16">
        <Logo className="w-full md:w-96" />
        <div className="grid grid-cols-2 md:flex md:gap-24">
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
