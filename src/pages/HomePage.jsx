import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import { motion as Motion } from 'framer-motion'
import { profileConfig, projectList, shippedProducts, uiText } from '@/data/config'
import { useLanguage } from '@/i18n/language'
import { ProjectCard } from '@/components/ProjectCard'

/** 按域名解析站点 favicon（Google s2）；可用 faviconHost 覆盖子域无图标的情况 */
function faviconSrcForProduct(item) {
  try {
    const host =
      item.faviconHost?.trim() ||
      (typeof item.href === 'string' ? new URL(item.href).hostname : '')
    if (!host) return ''
    return `https://www.google.com/s2/favicons?sz=32&domain=${encodeURIComponent(host)}`
  } catch {
    return ''
  }
}

function HomePage() {
  const { language } = useLanguage()
  const t = (value) =>
    typeof value === 'string' ? value : (value?.[language] ?? value?.en ?? '')

  return (
    <div className="space-y-12 md:space-y-16">
      <section className="grid gap-6 p-0 md:gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <Motion.div
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex h-full flex-col justify-end gap-7"
        >
          <p className="-mt-3 text-xs tracking-[0.2em] uppercase text-[var(--text-kicker)]">
            {t(profileConfig.hero.kicker)}
          </p>
          <h1 className="max-w-md text-left text-4xl font-thin leading-[1.2] tracking-[0.05em] uppercase sm:text-5xl md:text-7xl">
            {profileConfig.hero.lines[language]}
          </h1>
        </Motion.div>
        <Motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="self-end pb-1 text-xs font-light leading-relaxed text-[var(--text-muted)]"
        >
          {t(profileConfig.hero.description)}
        </Motion.p>
      </section>

      <section>
        <h2 className="text-xl tracking-wide uppercase">
          {t(uiText.home.profileTitle)}
        </h2>
        <p className="max-w-3xl pt-3 whitespace-pre-line text-sm font-light leading-relaxed text-[var(--text-muted)]">
          {profileConfig.bio.map((paragraph) => t(paragraph)).join('\n')}
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="pb-3 text-xl tracking-wide uppercase">
          {t(uiText.home.shippedProductsTitle)}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {shippedProducts.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${t(item.name)} — ${t(uiText.home.shippedProductOpensNewTab)}`}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-[20px] border-[0.5px] border-[var(--border-ui)] bg-transparent px-3 py-3 text-sm font-normal leading-snug text-[var(--text)] outline-none transition-colors duration-200 ease-out hover:border-[var(--control-hover-border)] hover:bg-[var(--control-hover-bg)] hover:text-[var(--control-hover-fg)] focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <img
                src={faviconSrcForProduct(item)}
                alt=""
                width={16}
                height={16}
                className="size-4 shrink-0 rounded-sm object-contain"
                loading="lazy"
                decoding="async"
              />
              <span className="min-w-0 text-center leading-snug">{t(item.name)}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 pb-3">
          <h2 className="text-xl tracking-wide uppercase">{t(uiText.home.projectsTitle)}</h2>
          <Link
            to="/projects"
            className="text-xs tracking-[0.14em] uppercase text-[var(--link-fg)] transition hover:text-[var(--link-hover-fg)]"
          >
            {t(uiText.home.viewAllProjects)}
          </Link>
        </div>
        <div className="grid gap-x-9 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
          {projectList.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="space-y-4 p-0">
        <h2 className="text-xl tracking-wide uppercase">{t(uiText.home.contactTitle)}</h2>
        <ul className="space-y-2 pt-4">
          {profileConfig.contacts.map((contact) => (
            <li key={t(contact.label)}>
              <a
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={
                  contact.href.startsWith('http') ? 'noreferrer noopener' : undefined
                }
                className="inline-flex items-center gap-2 text-sm text-[var(--link-fg)] hover:text-[var(--link-hover-fg)]"
              >
                {contact.href.startsWith('mailto:') ? (
                  <Mail
                    className="size-4 shrink-0 opacity-90"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                ) : null}
                <span className="tracking-[0.12em] uppercase">{t(contact.label)}</span>
                <span>{contact.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default HomePage
