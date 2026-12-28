'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import { LIVE_GAMES } from '@/lib/games'
import { COMPANY, EMAIL, MAILTO } from '@/lib/site'
import Reveal from '@/components/ui/Reveal'

const VALUES = [
  { n: '01', titleKey: 'about.v1.title', descKey: 'about.v1.desc' },
  { n: '02', titleKey: 'about.v2.title', descKey: 'about.v2.desc' },
  { n: '03', titleKey: 'about.v3.title', descKey: 'about.v3.desc' },
] as const

const DO_ITEMS = [
  { titleKey: 'aboutpage.do1.title', descKey: 'aboutpage.do1.desc' },
  { titleKey: 'aboutpage.do2.title', descKey: 'aboutpage.do2.desc' },
  { titleKey: 'aboutpage.do3.title', descKey: 'aboutpage.do3.desc' },
] as const

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid sm:grid-cols-[200px_1fr] gap-1 sm:gap-6 py-4 border-b border-hairline last:border-0">
      <dt className="text-[14px] font-semibold text-text-2">{label}</dt>
      <dd className="text-[15px] text-white">{children}</dd>
    </div>
  )
}

export default function AboutPage() {
  const { t } = useI18n()

  return (
    <>
      <header className="surface-violet">
        <div className="max-w-[1240px] mx-auto px-6 pt-32 pb-16 md:pt-40 md:pb-20">
          <Reveal>
            <span className="tag">{t('aboutpage.kicker')}</span>
            <h1 className="display mt-6 text-[40px] md:text-[60px] text-white max-w-[900px] text-balance">{t('aboutpage.desc')}</h1>
          </Reveal>
        </div>
      </header>

      {/* Story + how we work */}
      <div className="max-w-[1240px] mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <Reveal>
          <h2 className="display text-[32px] md:text-[40px] text-white">{t('aboutpage.story.title')}</h2>
          <div className="mt-6 flex flex-col gap-4 text-[16px] leading-[1.7] text-text-2">
            <p>{t('aboutpage.story.p1')}</p>
            <p>{t('aboutpage.story.p2')}</p>
            <p>{t('aboutpage.story.p3')}</p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 className="display text-[32px] md:text-[40px] text-white">{t('aboutpage.values.title')}</h2>
          <ol className="mt-6 grid gap-4">
            {VALUES.map((v) => (
              <li key={v.n} className="rounded-[24px] bg-violet-tint text-card-ink p-6 grid grid-cols-[auto_1fr] gap-x-5">
                <span className="font-display font-extrabold text-[24px] leading-none text-violet tabular">{v.n}</span>
                <div>
                  <h3 className="text-[17px] font-bold leading-snug">{t(v.titleKey)}</h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-card-muted">{t(v.descKey)}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      {/* What we do */}
      <div className="max-w-[1240px] mx-auto px-6 pb-20 md:pb-28">
        <Reveal>
          <h2 className="display text-[32px] md:text-[40px] text-white">{t('aboutpage.do.title')}</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {DO_ITEMS.map((item) => (
              <div key={item.titleKey} className="card-base p-6 md:p-7">
                <h3 className="text-[17px] font-bold text-white">{t(item.titleKey)}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-text-2">{t(item.descKey)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Company profile (会社概要) */}
      <section id="company" className="max-w-[1240px] mx-auto px-6 pb-20 md:pb-28">
        <Reveal>
          <h2 className="display text-[32px] md:text-[40px] text-white">{t('company.title')}</h2>
          <dl className="mt-8 card-base px-6 md:px-10 py-2">
            <Row label={t('company.name')}>{COMPANY.name}</Row>
            {COMPANY.legalForm && <Row label={t('company.form')}>{t('company.form.value')}</Row>}
            {COMPANY.representative && <Row label={t('company.rep')}>{t('company.rep.value')}</Row>}
            <Row label={t('company.address')}>{COMPANY.address ?? t('company.location')}</Row>
            {COMPANY.founded && <Row label={t('company.founded')}>{COMPANY.founded}</Row>}
            <Row label={t('company.business')}>{t('company.business.value')}</Row>
            <Row label={t('company.games')}>{LIVE_GAMES.map((g) => g.name).join(', ')}</Row>
            <Row label={t('company.contact')}>
              <a href={MAILTO} className="link">{EMAIL}</a>
            </Row>
            <Row label={t('company.web')}>https://houneteam.com</Row>
          </dl>
        </Reveal>
      </section>

      {/* CTA */}
      <div className="max-w-[1240px] mx-auto px-6 pb-24 md:pb-32">
        <Reveal className="surface-violet rounded-[28px] p-8 md:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <span className="tag">{t('aboutpage.cta.kicker')}</span>
            <h2 className="display mt-5 text-[32px] md:text-[40px] text-white">{t('aboutpage.cta.title')}</h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-white max-w-[30rem]">{t('aboutpage.cta.desc')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact/?topic=partnership" className="btn-primary">
              {t('aboutpage.cta.btn1')}
            </Link>
            <Link href="/games/" className="btn-frost">
              {t('aboutpage.cta.btn2')}
            </Link>
          </div>
        </Reveal>
      </div>
    </>
  )
}
