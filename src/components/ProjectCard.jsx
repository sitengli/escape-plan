import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion as Motion } from 'framer-motion'
import { uiText } from '@/data/config'
import { useLanguage } from '@/i18n/language'
import { projectHeroStyle } from '@/lib/projectHero'

const outlineTagClassName =
  'inline-flex min-w-0 max-w-full items-center rounded-full border-[0.5px] border-[var(--border-ui)] px-3 py-1.5 text-[10px] font-normal uppercase leading-none tracking-[0.12em] text-[var(--pill-outline-fg)]'

export function ProjectCard({ project, index }) {
  const { language } = useLanguage()
  const t = (value) =>
    typeof value === 'string' ? value : (value?.[language] ?? value?.en ?? '')

  return (
    <Motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group h-full rounded-[20px]"
    >
      <Link
        to={`/projects/${project.id}`}
        aria-label={`${t(project.name)} — ${t(uiText.home.viewProject)}`}
        className="flex h-full flex-col gap-0 p-0 outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
      >
        <div
          className={`relative mb-4 aspect-video w-full shrink-0 overflow-hidden rounded-2xl bg-[var(--surface-2)] ${project.heroCoverUrl ? 'bg-cover bg-center' : ''}`}
          style={
            project.heroCoverUrl
              ? { backgroundImage: `url(${project.heroCoverUrl})` }
              : projectHeroStyle(index)
          }
          aria-hidden
        />
        <h3 className="flex min-w-0 items-center gap-1 py-0 text-base font-normal leading-snug tracking-tight text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent)] group-focus-within:text-[var(--accent)]">
          <span className="min-w-0">{t(project.name)}</span>
          <ArrowRight
            className="size-3.5 shrink-0 text-[var(--accent)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
            strokeWidth={2}
            aria-hidden
          />
        </h3>
        <p className="pt-3 pb-4 flex-1 text-left text-xs font-light leading-relaxed text-[var(--text-muted)]">
          {t(project.summary)}
        </p>
        {project.tags?.length ? (
          <div className="flex flex-wrap gap-1.5 pb-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex max-w-full items-center rounded-full border-[0.5px] border-[var(--border-ui)] px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-[var(--text-kicker)]"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
        <div className="mt-0 flex flex-wrap gap-2">
          <span className="inline-flex max-w-full items-center rounded-full bg-[var(--pill-bg)] px-3 py-1.5 text-[10px] font-semibold uppercase leading-none tracking-[0.14em] text-[var(--pill-fg)]">
            {project.year}
          </span>
          <span className={outlineTagClassName}>{t(project.role)}</span>
        </div>
      </Link>
    </Motion.article>
  )
}
