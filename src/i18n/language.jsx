import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const LANG_STORAGE_KEY = 'portfolio-language'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('zh')

  useEffect(() => {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY)
    if (stored === 'zh' || stored === 'en') {
      setLanguage(stored)
    }
  }, [])

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'zh' ? 'en' : 'zh'))
  }

  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, language)
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
  }, [language])

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage }),
    [language],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
