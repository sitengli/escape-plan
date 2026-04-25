import Bytedance from '@thesvg/react/bytedance'
import { motion as Motion } from 'framer-motion'
import { profileConfig, uiText, workExperiences } from '@/data/config'
import { useLanguage } from '@/i18n/language'

function WorkHighlightBullet() {
  return (
    <svg
      width={4}
      height={4}
      viewBox="0 0 4 4"
      className="shrink-0"
      aria-hidden
    >
      <circle cx="2" cy="2" r="2" fill="currentColor" />
    </svg>
  )
}

function WorkPage() {
  const { language } = useLanguage()
  const t = (value) =>
    typeof value === 'string' ? value : (value?.[language] ?? value?.en ?? '')

  const workExperiencePeriodClassName =
    'pt-1 text-xs tracking-[0.14em] uppercase text-[var(--text-kicker)]'

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-3">
        <Motion.h1
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-4xl font-medium md:text-5xl"
        >
          {t(uiText.work.pageTitle)}
        </Motion.h1>
        <Motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="max-w-2xl text-sm font-light leading-relaxed text-[var(--text-muted)]"
        >
          {t(profileConfig.roleLabel)}{' '}
          {language === 'zh'
            ? '职业路径时间线，聚焦关键里程碑、职责与可量化成果。'
            : 'career timeline with clear milestones, responsibilities, and measurable outcomes.'}
        </Motion.p>
      </header>

      <section className="flex flex-col gap-5">
        {workExperiences.map((item, index) => (
          <article
            key={`${t(item.period)}-${t(item.title)}-${index}`}
            className="grid gap-3 px-0 py-5 sm:py-6 md:grid-cols-[180px_1fr]"
          >
            <p className={workExperiencePeriodClassName}>{t(item.period)}</p>
            <div className="space-y-2">
              <h2 className="pb-3 text-2xl font-medium">{t(item.title)}</h2>
              <p className="flex items-center gap-2 pb-3 text-sm tracking-[0.08em] uppercase text-[var(--text-kicker)]">
                {item.company.toLowerCase().includes('bytedance') ? (
                  <Bytedance className="size-4 shrink-0" aria-hidden />
                ) : null}
                <span>{item.company}</span>
              </p>
              <p className="pb-2 text-sm font-light leading-relaxed text-[var(--text)]">
                {t(item.details)}
              </p>
              <ul className="space-y-1 pt-2">
                {item.highlights.map((highlight) => (
                  <li
                    key={t(highlight)}
                    className="flex items-center gap-2 text-sm font-light leading-relaxed text-[var(--text-muted)]"
                  >
                    <WorkHighlightBullet />
                    <span className="min-w-0">{t(highlight)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}

export default WorkPage
