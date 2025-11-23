import React, { useMemo } from 'react'
import Link from '@docusaurus/Link'
import { useLocation } from '@docusaurus/router'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Translate from '@docusaurus/Translate'
import { Button } from './ui/button'

export function LocaleToggleButton({ className = '' }: { className?: string }) {
  const {
    i18n: { currentLocale, defaultLocale, locales },
  } = useDocusaurusContext()
  const { pathname } = useLocation()

  const targetLocale = useMemo(() => locales.find((locale) => locale !== currentLocale) ?? defaultLocale, [
    locales,
    currentLocale,
    defaultLocale,
  ])

  const targetPath = useMemo(() => {
    const prefix = `/${currentLocale}`
    if (currentLocale === defaultLocale) {
      const normalizedPath = pathname === '/' ? '' : pathname
      return `/${targetLocale}${normalizedPath}`
    }

    return pathname.startsWith(prefix) ? pathname.slice(prefix.length) || '/' : pathname
  }, [currentLocale, defaultLocale, pathname, targetLocale])

  const labelId = currentLocale === 'es' ? 'language.toggle.toEnglish' : 'language.toggle.toSpanish'

  return (
    <Link to={targetPath} className={`pointer-events-auto ${className}`}>
      <Button variant="outline" size="lg" className="w-full lg:w-auto !transition-all duration-300">
        <Translate id={labelId} description="Button to toggle between English and Spanish">
          Switch language
        </Translate>
      </Button>
    </Link>
  )
}
