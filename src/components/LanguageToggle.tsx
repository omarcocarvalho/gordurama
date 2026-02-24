import { useTranslation } from 'react-i18next'

export function LanguageToggle() {
  const { i18n } = useTranslation()

  const toggleLanguage = () => {
    const newLang = i18n.language.startsWith('pt') ? 'en' : 'pt'
    i18n.changeLanguage(newLang)
  }

  const currentLang = i18n.language.startsWith('pt') ? 'PT' : 'EN'

  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1 text-sm font-medium rounded-md border border-gray-300 hover:bg-gray-50 transition-colors"
      aria-label="Toggle language"
    >
      {currentLang === 'EN' ? '🇧🇷 PT' : '🇺🇸 EN'}
    </button>
  )
}
