import { createContext, useContext } from 'react'

/** 在 column / 分栏内为 true，嵌套列表不画左侧「根线」 */
const NotionInColumnContext = createContext(false)

/** 块级竖直 40px：用 flex+gap，避免与 p/blockquote 的 margin 折叠导致「没间距」 */
const GAP_Y = 'flex min-w-0 flex-col gap-[40px]'

function renderRichFragment(fragment) {
  const { plain_text, annotations, href } = fragment
  let node = plain_text
  if (annotations?.code) {
    node = (
      <code className="rounded bg-[var(--surface-2)] px-1 py-0.5 font-mono text-[0.9em] text-[var(--text)]">
        {node}
      </code>
    )
  }
  if (annotations?.strikethrough) node = <s>{node}</s>
  if (annotations?.italic) node = <em>{node}</em>
  if (annotations?.bold) node = <strong>{node}</strong>
  if (annotations?.underline) node = <u>{node}</u>
  if (href) {
    node = (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className="text-[var(--accent)] underline decoration-[var(--accent-border)] underline-offset-2 hover:opacity-90"
      >
        {node}
      </a>
    )
  }
  return node
}

function RichText({ rich }) {
  if (!rich?.length) return null
  return (
    <>
      {rich.map((fragment, i) => (
        <span key={i}>{renderRichFragment(fragment)}</span>
      ))}
    </>
  )
}

function imageSrc(block) {
  const im = block.image
  if (!im) return ''
  if (im.type === 'external') return im.external?.url ?? ''
  if (im.type === 'file') return im.file?.url ?? ''
  return ''
}

function BlockChildren({ blocks }) {
  if (!blocks?.length) return null
  const inColumn = useContext(NotionInColumnContext)
  return (
    <div
      className={
        inColumn
          ? GAP_Y
          : `${GAP_Y} border-l border-[var(--border-ui)]/80 pl-4`
      }
    >
      {blocks.map((child) => (
        <NotionBlock key={child.id} block={child} />
      ))}
    </div>
  )
}

function NotionBlock({ block }) {
  const type = block.type
  if (!type || type === 'unsupported') return null

  if (type === 'paragraph') {
    const p = block.paragraph
    if (!p?.rich_text?.length) return <div className="min-h-0" aria-hidden />
    return (
      <p className="m-0 font-light leading-relaxed text-[var(--text-muted)]">
        <RichText rich={p.rich_text} />
      </p>
    )
  }

  if (type === 'heading_1') {
    return (
      <h2 className="m-0 pt-0 text-2xl font-medium tracking-tight text-[var(--text-h)]">
        <RichText rich={block.heading_1.rich_text} />
      </h2>
    )
  }
  if (type === 'heading_2') {
    return (
      <h3 className="m-0 pt-0 text-xl font-medium tracking-tight text-[var(--text-h)]">
        <RichText rich={block.heading_2.rich_text} />
      </h3>
    )
  }
  if (type === 'heading_3') {
    return (
      <h4 className="m-0 pt-0 text-lg font-medium text-[var(--text-h)]">
        <RichText rich={block.heading_3.rich_text} />
      </h4>
    )
  }

  if (type === 'bulleted_list_item') {
    return (
      <div className="m-0 flex min-w-0 gap-2">
        <span className="mt-2 size-1 shrink-0 rounded-full bg-[var(--text-muted)]" aria-hidden />
        <div className={`min-w-0 flex-1 ${GAP_Y}`}>
          <p className="m-0 font-light leading-relaxed text-[var(--text-muted)]">
            <RichText rich={block.bulleted_list_item.rich_text} />
          </p>
          <BlockChildren blocks={block.children} />
        </div>
      </div>
    )
  }

  if (type === 'numbered_list_item') {
    return (
      <div className={`m-0 pl-1 ${GAP_Y}`}>
        <p className="m-0 font-light leading-relaxed text-[var(--text-muted)]">
          <RichText rich={block.numbered_list_item.rich_text} />
        </p>
        <BlockChildren blocks={block.children} />
      </div>
    )
  }

  if (type === 'to_do') {
    const checked = Boolean(block.to_do.checked)
    return (
      <label className="flex items-start gap-2 font-light text-[var(--text-muted)]">
        <input type="checkbox" checked={checked} readOnly className="mt-1" />
        <span>
          <RichText rich={block.to_do.rich_text} />
        </span>
      </label>
    )
  }

  if (type === 'quote') {
    return (
      <blockquote className="m-0 border-l-2 border-[var(--accent)] pl-4 font-light italic text-[var(--text-muted)]">
        <RichText rich={block.quote.rich_text} />
      </blockquote>
    )
  }

  if (type === 'callout') {
    const icon = block.callout.icon
    const emoji = icon?.type === 'emoji' ? icon.emoji : null
    return (
      <div className="m-0 flex min-w-0 gap-3 rounded-[20px] border-[0.5px] border-[var(--border-ui)] bg-[var(--surface-2)] p-4">
        {emoji ? <span className="text-lg leading-none">{emoji}</span> : null}
        <div className={`min-w-0 flex-1 font-light text-[var(--text-muted)] ${GAP_Y}`}>
          <div className="min-w-0">
            <RichText rich={block.callout.rich_text} />
          </div>
          <BlockChildren blocks={block.children} />
        </div>
      </div>
    )
  }

  if (type === 'divider') {
    return <hr className="m-0 shrink-0 border-0 border-t border-[var(--border-ui)]" />
  }

  if (type === 'code') {
    const code = block.code
    const text = code.rich_text?.map((t) => t.plain_text).join('') ?? ''
    return (
      <pre className="m-0 w-full min-w-0 max-w-full overflow-x-auto rounded-[16px] border-[0.5px] border-[var(--border-ui)] bg-[var(--surface-2)] p-4 text-xs leading-relaxed">
        <code className="font-mono text-[var(--text)]">{text}</code>
      </pre>
    )
  }

  if (type === 'image') {
    const src = imageSrc(block)
    if (!src) return null
    const caption = block.image?.caption
    return (
      <figure className={`m-0 ${GAP_Y}`}>
        <img
          src={src}
          alt=""
          className="h-auto w-full max-w-full rounded-2xl border-[0.5px] border-[var(--border-ui)] object-contain"
          loading="lazy"
          decoding="async"
        />
        {caption?.length ? (
          <figcaption className="text-center text-xs text-[var(--text-kicker)]">
            <RichText rich={caption} />
          </figcaption>
        ) : null}
      </figure>
    )
  }

  if (type === 'video') {
    const v = block.video
    const src = v?.type === 'external' ? v.external?.url : v?.file?.url
    if (!src) return null
    return (
      <div className="m-0 overflow-hidden rounded-2xl border-[0.5px] border-[var(--border-ui)]">
        <video className="w-full" controls playsInline preload="metadata" src={src} />
      </div>
    )
  }

  if (type === 'bookmark') {
    const url = block.bookmark?.url
    if (!url) return null
    return (
      <a
        href={url}
        target="_blank"
        rel="noreferrer noopener"
        className="m-0 block rounded-[20px] border-[0.5px] border-[var(--border-ui)] px-4 py-3 text-sm text-[var(--accent)] underline-offset-2 hover:bg-[var(--surface-2)]"
      >
        {url}
      </a>
    )
  }

  if (type === 'toggle') {
    const summary = block.toggle?.rich_text
    return (
      <details className="m-0 rounded-[16px] border-[0.5px] border-[var(--border-ui)] bg-[var(--surface)] px-4 py-2">
        <summary className="cursor-pointer select-none text-sm font-medium text-[var(--text)]">
          <RichText rich={summary} />
        </summary>
        <div className="mt-0">
          <div className={`pt-[40px] ${GAP_Y}`}>
            <BlockChildren blocks={block.children} />
          </div>
        </div>
      </details>
    )
  }

  if (type === 'column_list') {
    const n = Math.min(Math.max(block.children?.length ?? 1, 1), 6)
    const mdCols =
      n === 1
        ? 'md:grid-cols-1'
        : n === 2
          ? 'md:grid-cols-2'
          : n === 3
            ? 'md:grid-cols-3'
            : n === 4
              ? 'md:grid-cols-4'
              : n === 5
                ? 'md:grid-cols-5'
                : 'md:grid-cols-6'
    return (
      <div
        className={`m-0 grid w-full min-w-0 grid-cols-1 gap-[40px] ${mdCols}`}
        data-notion-cols={n}
      >
        {block.children?.map((col) => (
          <NotionInColumnContext.Provider key={col.id} value={true}>
            <div className={`min-w-0 ${GAP_Y}`}>
              <BlockChildren blocks={col.children} />
            </div>
          </NotionInColumnContext.Provider>
        ))}
      </div>
    )
  }

  if (type === 'column') {
    return (
      <NotionInColumnContext.Provider value={true}>
        <div className={`min-w-0 max-w-full ${GAP_Y}`}>
          <BlockChildren blocks={block.children} />
        </div>
      </NotionInColumnContext.Provider>
    )
  }

  if (type === 'synced_block') {
    return <BlockChildren blocks={block.children} />
  }

  if (type === 'table_of_contents' || type === 'table' || type === 'equation') {
    return null
  }

  return (
    <p className="m-0 text-xs text-[var(--text-kicker)]">
      [未渲染块类型: {type}]
    </p>
  )
}

/** 渲染由 notion-sync 写入的 blocks 树；版式偏长文阅读、无边框卡片，随页面自然滚动 */
export default function NotionPageBody({ blocks }) {
  if (!blocks?.length) return null
  return (
    <div
      className={`notion-body w-full min-w-0 max-w-full ${GAP_Y} pb-8 text-[0.9375rem] leading-[1.75] text-[var(--text)] [overflow-wrap:break-word] sm:pb-16 sm:text-base sm:leading-[1.8] [&_img]:h-auto [&_img]:w-full [&_img]:max-w-full [&_pre]:max-w-full`}
    >
      {blocks.map((b) => (
        <NotionBlock key={b.id} block={b} />
      ))}
    </div>
  )
}
