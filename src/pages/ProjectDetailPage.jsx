import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, Home } from 'lucide-react'
import { getProjectById, getProjectNeighbors, uiText } from '@/data/config'
import { useLanguage } from '@/i18n/language'
import { projectHeroStyle } from '@/lib/projectHero'
import NotionPageBody from '@/components/NotionPageBody'
import ProjectDetailCaseContent from '@/components/ProjectDetailCaseContent'

function thumbUrl(item) {
  return item.thumbSrc ?? item.poster ?? (item.type === 'image' ? item.src : '')
}

function ProjectDetailMediaSection({ project, heroStyle, t }) {
  const gallery = useMemo(
    () => (Array.isArray(project?.gallery) ? project.gallery : []),
    [project.gallery],
  )
  const hasGallery = gallery.length > 0
  const [selectedIndex, setSelectedIndex] = useState(0)
  const videoRef = useRef(null)
  const selected = gallery[selectedIndex]

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const item = gallery[selectedIndex]
    if (item?.type !== 'video') {
      v.pause()
    }
  }, [selectedIndex, gallery])

  const mediaLabel = (item) => {
    if (item.label) return t(item.label)
    return item.type === 'video' ? t(uiText.project.mediaVideo) : t(uiText.project.mediaImage)
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div
        className="relative flex min-h-[220px] w-full items-center justify-center overflow-hidden rounded-2xl border-[0.5px] border-[var(--border-ui)] bg-[var(--surface-2)] sm:min-h-[280px] lg:aspect-video lg:min-h-0"
        role="region"
        aria-label={t(uiText.project.previewHint)}
      >
        {hasGallery && selected?.type === 'video' ? (
          <video
            ref={videoRef}
            key={`${project.id}-video-${selectedIndex}`}
            className="max-h-full w-full object-contain"
            controls
            playsInline
            preload="metadata"
            poster={selected.poster}
            src={selected.src}
          />
        ) : null}
        {hasGallery && selected?.type === 'image' ? (
          <img
            key={`${project.id}-img-${selectedIndex}`}
            src={selected.src}
            alt=""
            className="max-h-full max-w-full object-contain"
            loading="lazy"
            decoding="async"
          />
        ) : null}
        {!hasGallery ? (
          project.heroCoverUrl ? (
            <img
              src={project.heroCoverUrl}
              alt=""
              className="absolute inset-0 size-full object-cover"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="absolute inset-0" style={heroStyle} aria-hidden />
          )
        ) : null}
      </div>

      {hasGallery ? (
        <div
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 pt-1 [scrollbar-width:thin]"
          role="tablist"
          aria-label={t(uiText.project.selectMediaThumb)}
        >
          {gallery.map((item, i) => {
            const isActive = i === selectedIndex
            const tu = thumbUrl(item)
            return (
              <button
                key={`${project.id}-thumb-${i}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedIndex(i)}
                className={`relative flex h-[72px] w-[120px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border-2 bg-[var(--surface-2)] text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
                  isActive
                    ? 'border-[var(--accent)] shadow-sm'
                    : 'border-transparent opacity-90 hover:opacity-100'
                }`}
              >
                {tu ? (
                  <span
                    className="block h-full w-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${tu})` }}
                    aria-hidden
                  />
                ) : (
                  <span className="flex flex-1 items-center justify-center text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {mediaLabel(item)}
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-1.5 py-1 text-[10px] font-medium leading-tight text-white">
                  {mediaLabel(item)}
                </span>
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

function ProjectDetailPage() {
  const { language } = useLanguage()
  const t = (value) =>
    typeof value === 'string' ? value : (value?.[language] ?? value?.en ?? '')

  const { id: projectSlug } = useParams()
  const project = getProjectById(projectSlug)
  const { index, prev, next } = getProjectNeighbors(projectSlug)

  if (!project) {
    return (
      <section className="space-y-4 p-5 sm:p-8">
        <p className="text-xs tracking-[0.2em] uppercase text-[var(--text-kicker)]">
          {t(uiText.project.notFound)}
        </p>
        <h1 className="text-3xl font-medium">{t(uiText.project.unknownId)}</h1>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link
            to="/projects"
            className="text-[var(--accent)] underline hover:opacity-90"
          >
            {t(uiText.project.backToProjects)}
          </Link>
          <Link to="/" className="text-[var(--link-fg)] underline hover:text-[var(--link-hover-fg)]">
            {t(uiText.project.backHome)}
          </Link>
        </div>
      </section>
    )
  }

  const heroStyle = index >= 0 ? projectHeroStyle(index) : undefined
  const metaLine =
    project.previewMeta != null
      ? t(project.previewMeta)
      : `${project.year} · ${t(project.role)}${project.stack?.[0] ? ` · ${project.stack[0]}` : ''}`

  const isNotion = project.contentSource === 'notion'
  const hasNotionBlocks = (project.notionBlocks?.length ?? 0) > 0
  const hasStack = (project.stack?.length ?? 0) > 0
  const hasResults = (project.results?.length ?? 0) > 0
  /** 本地项目固定有叙事块；Notion 项目有同步正文或技术栈之一即展示正文区 */
  const showCaseSection = !isNotion || hasNotionBlocks || hasStack

  return (
    <article className="w-full min-w-0 space-y-8">
      <section className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:items-start xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)] xl:gap-12">
        <div className="flex min-w-0 flex-col gap-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-[var(--text-muted)]">
            <Link
              to="/"
              className="inline-flex shrink-0 items-center rounded-md p-1 text-[var(--link-fg)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
              aria-label={t(uiText.project.breadcrumbHome)}
            >
              <Home className="size-4" strokeWidth={1.75} aria-hidden />
            </Link>
            <ChevronRight className="size-3.5 shrink-0 opacity-50" aria-hidden />
            <Link
              to="/projects"
              className="shrink-0 tracking-[0.08em] uppercase text-[var(--link-fg)] transition hover:text-[var(--link-hover-fg)]"
            >
              {t(uiText.nav.projects)}
            </Link>
            <ChevronRight className="size-3.5 shrink-0 opacity-50" aria-hidden />
            <span
              className="min-w-0 max-w-[200px] truncate font-medium text-[var(--text)] sm:max-w-[240px]"
              aria-current="page"
            >
              {t(project.name)}
            </span>
          </nav>

          <header className="space-y-3">
            <h1 className="text-3xl font-medium sm:text-4xl md:text-[2.25rem] md:leading-tight">
              {t(project.name)}
            </h1>
            <p className="text-xs font-normal leading-relaxed text-[var(--text-muted)]">{metaLine}</p>
            <p className="max-w-xl text-sm font-light leading-relaxed text-[var(--text-muted)]">
              {t(project.summary)}
            </p>
            {project.tags?.length ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex max-w-full items-center rounded-full border-[0.5px] border-[var(--border-ui)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--pill-outline-fg)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </header>

          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={t(uiText.project.openOnlineAria)}
              className="inline-flex w-fit items-center justify-center rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              {t(uiText.project.openOnline)}
            </a>
          ) : null}
        </div>

        <ProjectDetailMediaSection key={project.id} project={project} heroStyle={heroStyle} t={t} />
      </section>

      {showCaseSection ? (
        <ProjectDetailCaseContent>
          <div className="flex min-w-0 flex-col gap-10">
            {isNotion && !hasNotionBlocks ? (
              <p className="m-0 text-sm font-light leading-relaxed text-[var(--text-muted)]">
                {t(uiText.project.bodyEmptyHint)}
              </p>
            ) : null}
            {hasNotionBlocks ? <NotionPageBody blocks={project.notionBlocks} /> : null}

            {!isNotion ? (
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  { title: t(uiText.project.background), content: t(project.background) },
                  { title: t(uiText.project.challenge), content: t(project.challenge) },
                  { title: t(uiText.project.process), content: t(project.process) },
                ].map((block) => (
                  <div
                    key={block.title}
                    className="rounded-[20px] border-[0.5px] border-[var(--border-ui)] p-5"
                  >
                    <h2 className="mb-2 text-xs tracking-[0.16em] uppercase text-[var(--text-kicker)]">
                      {block.title}
                    </h2>
                    <p className="text-sm font-light leading-relaxed text-[var(--text-muted)]">
                      {block.content}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            {isNotion && hasStack ? (
              <section className="m-0 space-y-3 rounded-[20px] border-[0.5px] border-[var(--border-ui)] p-5">
                <h2 className="text-xs tracking-[0.16em] uppercase text-[var(--text-kicker)]">
                  {t(uiText.project.stack)}
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-[20px] border-[0.5px] border-[var(--border-ui)] px-3 py-1 text-xs tracking-[0.08em] uppercase"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {!isNotion ? (
              <section className="m-0 space-y-4 rounded-[20px] border-[0.5px] border-[var(--border-ui)] p-5">
                <h2 className="mb-3 text-xs tracking-[0.16em] uppercase text-[var(--text-kicker)]">
                  {t(uiText.project.stack)}
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {(project.stack ?? []).map((item) => (
                    <li
                      key={item}
                      className="rounded-[20px] border-[0.5px] border-[var(--border-ui)] px-3 py-1 text-xs tracking-[0.08em] uppercase"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                {hasResults ? (
                  <>
                    <h2 className="pt-3 text-xs tracking-[0.16em] uppercase text-[var(--text-kicker)]">
                      {t(uiText.project.coreResults)}
                    </h2>
                    <ul className="space-y-2">
                      {(project.results ?? []).map((result) => (
                        <li
                          key={t(result)}
                          className="text-sm font-light leading-relaxed text-[var(--text-muted)]"
                        >
                          - {t(result)}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </section>
            ) : null}
          </div>
        </ProjectDetailCaseContent>
      ) : null}

      <footer className="flex flex-col gap-6 border-t border-[var(--border-ui)] pt-8 sm:flex-row sm:items-stretch sm:justify-between">
        {prev ? (
          <Link
            to={`/projects/${prev.id}`}
            className="group flex max-w-full flex-col gap-1 rounded-[20px] border-[0.5px] border-transparent p-3 transition hover:border-[var(--border-ui)] hover:bg-[var(--surface-2)] sm:max-w-[42%]"
            aria-label={`${t(uiText.project.prev)}: ${t(prev.name)}`}
          >
            <span className="inline-flex items-center gap-1 text-xs tracking-[0.12em] uppercase text-[var(--text-kicker)]">
              <ArrowLeft className="size-3.5" strokeWidth={2} aria-hidden />
              {t(uiText.project.prev)}
            </span>
            <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)]">
              {t(prev.name)}
            </span>
          </Link>
        ) : (
          <span className="hidden sm:block sm:w-[42%]" aria-hidden />
        )}
        {next ? (
          <Link
            to={`/projects/${next.id}`}
            className="group flex max-w-full flex-col items-end gap-1 rounded-[20px] border-[0.5px] border-transparent p-3 text-right transition hover:border-[var(--border-ui)] hover:bg-[var(--surface-2)] sm:max-w-[42%]"
            aria-label={`${t(uiText.project.next)}: ${t(next.name)}`}
          >
            <span className="inline-flex items-center gap-1 text-xs tracking-[0.12em] uppercase text-[var(--text-kicker)]">
              {t(uiText.project.next)}
              <ArrowRight className="size-3.5" strokeWidth={2} aria-hidden />
            </span>
            <span className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent)]">
              {t(next.name)}
            </span>
          </Link>
        ) : null}
      </footer>

      <Link
        to="/"
        className="inline-block text-sm text-[var(--accent)] underline hover:opacity-90"
      >
        {t(uiText.project.backHome)}
      </Link>
    </article>
  )
}

export default ProjectDetailPage
