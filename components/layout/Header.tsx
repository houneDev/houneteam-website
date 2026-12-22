'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useI18n } from '@/lib/i18n'
import { cn, ease } from '@/lib/utils'
import { MAILTO } from '@/lib/site'

const LANG_LABELS: Record<string, string> = {
  en: 'EN',
  ja: 'JA',
  ru: 'RU',
}

export default function Header() {
  const { t, lang, setLang } = useI18n()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/games/', label: t('nav.games') },
    { href: '/about/', label: t('nav.about') },
  ]

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href.replace(/\/$/, ''))

  const solid = scrolled || menuOpen

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-200',
        solid ? 'bg-[rgba(11,8,24,0.9)] backdrop-blur-md border-hairline' : 'bg-transparent border-transparent'
      )}
    >
      <div className="max-w-[1240px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className={cn(
            'logo text-[26px] text-white transition-opacity duration-200',
            // On the home page the hero already shows the big wordmark; the header one appears after scrolling
            pathname === '/' && !solid && 'opacity-0 pointer-events-none'
          )}
          aria-label="HouneTeam home"
          tabIndex={pathname === '/' && !solid ? -1 : undefined}
        >
          houne team
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Main">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? 'page' : undefined}
              className={cn(
                'h-9 px-4 inline-flex items-center rounded-full text-[15px] font-medium transition-colors duration-150',
                isActive(href) ? 'text-white bg-[rgba(255,255,255,0.12)]' : 'text-white/80 hover:text-white'
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div ref={langRef} className="relative hidden md:block">
            <button
              onClick={() => setLangOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label="Language"
              className="h-9 px-3 rounded-full text-[13px] font-semibold text-white/80 border border-[rgba(255,255,255,0.24)] hover:text-white hover:border-[rgba(255,255,255,0.5)] transition-colors duration-150"
            >
              {LANG_LABELS[lang]}
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: ease.out }}
                  role="listbox"
                  className="absolute right-0 top-full mt-2 min-w-[96px] p-1 bg-night border border-hairline rounded-xl shadow-xl"
                >
                  {(['en', 'ja', 'ru'] as const).map((l) => (
                    <button
                      key={l}
                      role="option"
                      aria-selected={lang === l}
                      onClick={() => {
                        setLang(l)
                        setLangOpen(false)
                      }}
                      className={cn(
                        'block w-full h-9 px-3 rounded-lg text-[13px] font-semibold text-left transition-colors duration-100',
                        lang === l ? 'text-white bg-raised' : 'text-text-2 hover:text-white hover:bg-raised'
                      )}
                    >
                      {LANG_LABELS[l]}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href={MAILTO} className="hidden md:inline-flex btn-primary !h-9 !px-4 !text-[14px]">
            {t('nav.contact')}
          </a>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
          >
            <span className={cn('block w-5 h-0.5 bg-white transition-transform duration-200', menuOpen && 'rotate-45 translate-y-2')} />
            <span className={cn('block w-5 h-0.5 bg-white transition-opacity duration-200', menuOpen && 'opacity-0')} />
            <span className={cn('block w-5 h-0.5 bg-white transition-transform duration-200', menuOpen && '-rotate-45 -translate-y-2')} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: ease.out }}
            className="md:hidden border-t border-hairline"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'h-11 px-4 inline-flex items-center rounded-xl text-[15px] font-medium transition-colors duration-100',
                    isActive(href) ? 'text-white bg-raised' : 'text-text-2 hover:text-white'
                  )}
                >
                  {label}
                </Link>
              ))}
              <div className="mt-3 flex items-center gap-2">
                {(['en', 'ja', 'ru'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={cn(
                      'h-9 px-3 rounded-full text-[13px] font-semibold border transition-colors duration-100',
                      lang === l ? 'text-ink bg-white border-white' : 'text-text-2 border-[rgba(255,255,255,0.24)]'
                    )}
                  >
                    {LANG_LABELS[l]}
                  </button>
                ))}
              </div>
              <a href={MAILTO} className="mt-4 btn-primary">
                {t('nav.contact')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
