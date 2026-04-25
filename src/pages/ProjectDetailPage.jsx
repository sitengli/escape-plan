import { Link, useParams } from 'react-router-dom'
import { getProjectById, uiText } from '@/data/config'
import { useLanguage } from '@/i18n/language'

function ProjectDetailPage() {
  const { language } = useLanguage()
  const t = (value) =>
    typeof value === 'string' ? value : (value?.[language] ?? value?.en ?? '')

  const { id } = useParams()
  const project = getProjectById(id)

  if (!project) {
    return (
      <section className="space-y-4 p-5 sm:p-8">
        <p className="text-xs tracking-[0.2em] uppercase text-neutral-500 dark:text-neutral-400">
          {t(uiText.project.notFound)}
        </p>
        <h1 className="text-3xl font-medium">{t(uiText.project.unknownId)}</h1>
        <Link
          to="/"
          className="inline-block text-sm text-neutral-800 underline dark:text-neutral-200"
        >
          {t(uiText.project.backHome)}
        </Link>
      </section>
    )
  }

  return (
    <article className="space-y-8">
      <figure className="overflow-hidden" aria-hidden>
        <div className="h-[220px] w-full bg-neutral-100 dark:bg-neutral-800 sm:h-[280px] md:h-[420px]" />
      </figure>

      <header className="space-y-3 p-5 sm:p-8">
        <p className="text-xs tracking-[0.2em] uppercase text-neutral-500 dark:text-neutral-400">
          {project.year} / {t(project.role)}
        </p>
        <h1 className="text-3xl font-medium sm:text-4xl md:text-5xl">{t(project.name)}</h1>
        <p className="max-w-2xl text-sm font-light leading-relaxed text-neutral-700 dark:text-neutral-300">
          {t(project.summary)}
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        {[
          { title: t(uiText.project.background), content: t(project.background) },
          { title: t(uiText.project.challenge), content: t(project.challenge) },
          { title: t(uiText.project.process), content: t(project.process) },
        ].map((block) => (
          <div
            key={block.title}
            className="rounded-[20px] border-[0.5px] border-neutral-300 p-5 dark:border-neutral-600"
          >
            <h2 className="mb-2 text-xs tracking-[0.16em] uppercase text-neutral-500 dark:text-neutral-400">
              {block.title}
            </h2>
            <p className="text-sm font-light leading-relaxed text-neutral-700 dark:text-neutral-300">
              {block.content}
            </p>
          </div>
        ))}
      </section>

      <section className="space-y-4 rounded-[20px] border-[0.5px] border-neutral-300 p-5 dark:border-neutral-600">
        <h2 className="mb-3 text-xs tracking-[0.16em] uppercase text-neutral-500 dark:text-neutral-400">
          {t(uiText.project.stack)}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-[20px] border-[0.5px] border-neutral-300 px-3 py-1 text-xs tracking-[0.08em] uppercase dark:border-neutral-600"
            >
              {item}
            </li>
          ))}
        </ul>
        <h2 className="pt-3 text-xs tracking-[0.16em] uppercase text-neutral-500 dark:text-neutral-400">
          {t(uiText.project.coreResults)}
        </h2>
        <ul className="space-y-2">
          {project.results.map((result) => (
            <li
              key={t(result)}
              className="text-sm font-light leading-relaxed text-neutral-700 dark:text-neutral-300"
            >
              - {t(result)}
            </li>
          ))}
        </ul>
      </section>

      <Link
        to="/"
        className="inline-block text-sm text-neutral-800 underline dark:text-neutral-200"
      >
        {t(uiText.project.backHome)}
      </Link>
    </article>
  )
}

export default ProjectDetailPage
