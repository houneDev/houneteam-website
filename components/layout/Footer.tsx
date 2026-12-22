'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { EMAIL, LINKEDIN_URL, MAILTO, PLAY_DEV_URL } from '@/lib/site'
import { GooglePlayIcon, LinkedInIcon } from '@/components/ui/icons'

const LANG_LABELS: Record<string, string> = { en: 'EN', ja: 'JA', ru: 'RU' }

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-[13px] font-semibold text-white">{title}</span>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  )
}

const linkCls = 'text-[14px] text-text-2 hover:text-white transition-colors duration-150 w-fit'

export default function Footer() {
  const { t, lang, setLang } = useI18n()

  return (
    <footer className="border-t border-hairline">
      <div className="max-w-[1240px] mx-auto px-6 py-14">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-12">
          <div className="flex flex-col gap-4 max-w-[340px]">
            <Link href="/" className="logo text-[28px] text-white w-fit" aria-label="HouneTeam home">
              houne team
            </Link>
            <p className="text-[14px] leading-[1.6] text-text-2">{t('footer.tagline')}</p>
            <a href={MAILTO} className="link text-[14px] w-fit">
              {EMAIL}
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-12 gap-y-10">
            <Col title={t('footer.col.studio')}>
              <Link href="/" className={linkCls}>{t('footer.link.home')}</Link>
              <Link href="/games/" className={linkCls}>{t('footer.link.games')}</Link>
              <Link href="/about/" className={linkCls}>{t('footer.link.about')}</Link>
              <Link href="/about/#company" className={linkCls}>{t('footer.link.company')}</Link>
              <Link href="/contact/" className={linkCls}>{t('footer.link.contact')}</Link>
            </Col>
            <Col title={t('footer.col.legal')}>
              <Link href="/privacy/" className={linkCls}>{t('footer.link.privacy')}</Link>
              <Link href="/terms/" className={linkCls}>{t('footer.link.terms')}</Link>
            </Col>
            <Col title={t('footer.col.follow')}>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={cn(linkCls, 'inline-flex items-center gap-2')}>
                <LinkedInIcon size={14} /> LinkedIn
              </a>
              <a href={PLAY_DEV_URL} target="_blank" rel="noopener noreferrer" className={cn(linkCls, 'inline-flex items-center gap-2')}>
                <GooglePlayIcon size={14} /> Google Play
              </a>
            </Col>
            <Col title={t('footer.col.language')}>
              <div className="flex gap-2">
                {(['en', 'ja', 'ru'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={cn(
                      'h-8 px-3 rounded-full text-[12px] font-semibold border transition-colors duration-100',
                      lang === l
                        ? 'text-ink bg-white border-white'
                        : 'text-text-2 border-[rgba(255,255,255,0.2)] hover:text-white hover:border-[rgba(255,255,255,0.4)]'
                    )}
                  >
                    {LANG_LABELS[l]}
                  </button>
                ))}
              </div>
            </Col>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[13px] text-text-3">
          <p>
            &copy; {new Date().getFullYear()} HouneTeam. {t('footer.copyright')}
          </p>
          <p>{t('company.location')}</p>
        </div>
      </div>
    </footer>
  )
}
