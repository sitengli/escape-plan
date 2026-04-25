/**
 * 项目详情页「正文/案例区」统一样式（全站 /projects/:id 共用）：
 * 上接顶部 Hero+媒体，顶部分隔线、内边距与全宽内层一致。
 * 子区域顺序与间距在 ProjectDetailPage 内用 flex+gap 编排。
 */
export const projectDetailCaseSectionClass =
  'w-full min-w-0 border-t border-[var(--border-ui)]/50 pt-10 sm:pt-12'

export const projectDetailCaseInnerClass = 'w-full min-w-0 max-w-full'

export default function ProjectDetailCaseContent({ children }) {
  if (children == null) return null
  return (
    <section className={projectDetailCaseSectionClass} aria-label="Case content">
      <div className={projectDetailCaseInnerClass}>{children}</div>
    </section>
  )
}
