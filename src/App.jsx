import { Link, NavLink, Route, Routes } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { profileConfig, uiText } from '@/data/config'
import { useLanguage } from '@/i18n/language'
import { useTheme } from '@/theme/ThemeContext'
import HomePage from '@/pages/HomePage'
import ProjectsPage from '@/pages/ProjectsPage'
import ProjectDetailPage from '@/pages/ProjectDetailPage'
import WorkPage from '@/pages/WorkPage'

function AppLayout() {
  const { language, toggleLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const t = (value) =>
    typeof value === 'string' ? value : (value?.[language] ?? value?.en ?? '')

  const navClass = ({ isActive }) =>
    `px-3 py-1 text-xs tracking-[0.14em] uppercase transition md:text-sm ${
      isActive
        ? 'font-semibold text-[var(--text)]'
        : 'text-[var(--link-fg)] hover:text-[var(--link-hover-fg)]'
    }`

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="mx-auto flex w-full max-w-5xl flex-col px-4 py-6 sm:px-6 md:px-10 md:py-8">
        <header className="mb-8 flex flex-col gap-3 pb-4 sm:mb-12 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/" className="text-xs tracking-[0.2em] uppercase">
            {t(profileConfig.siteName)}
          </Link>
          <nav className="flex items-center gap-2 overflow-x-auto pb-1">
            <NavLink to="/" end className={navClass}>
              {t(uiText.nav.home)}
            </NavLink>
            <NavLink to="/projects" className={navClass}>
              {t(uiText.nav.projects)}
            </NavLink>
            <NavLink to="/work" className={navClass}>
              {t(uiText.nav.work)}
            </NavLink>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t(theme === 'dark' ? uiText.nav.themeToLight : uiText.nav.themeToDark)}
              className="flex items-center justify-center rounded-md p-2 text-[var(--link-fg)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
            >
              {theme === 'dark' ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
            </button>
            <button
              type="button"
              onClick={toggleLanguage}
              className="px-3 py-1 text-xs tracking-[0.14em] uppercase text-[var(--link-fg)] transition hover:text-[var(--text)] md:text-sm"
            >
              {language === 'zh' ? 'EN' : '中'}
            </button>
          </nav>
        </header>
        <main className="pb-12">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default AppLayout
