import { motion as Motion } from 'framer-motion'
import { projectList, uiText } from '@/data/config'
import { useLanguage } from '@/i18n/language'
import { ProjectCard } from '@/components/ProjectCard'

function ProjectsPage() {
  const { language } = useLanguage()
  const t = (value) =>
    typeof value === 'string' ? value : (value?.[language] ?? value?.en ?? '')

  return (
    <div className="space-y-10 md:space-y-12">
      <header className="flex flex-col gap-3">
        <Motion.div
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col gap-3"
        >
          <p className="text-xs tracking-[0.2em] uppercase text-[var(--text-kicker)]">
            {t(uiText.projects.kicker)}
          </p>
          <h1 className="text-4xl font-medium md:text-5xl">{t(uiText.projects.pageTitle)}</h1>
        </Motion.div>
        <Motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="max-w-2xl text-sm font-light leading-relaxed text-[var(--text-muted)]"
        >
          {t(uiText.projects.intro)}
        </Motion.p>
      </header>

      <section className="grid gap-x-9 gap-y-12 sm:grid-cols-2 md:grid-cols-3">
        {projectList.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </section>
    </div>
  )
}

export default ProjectsPage
