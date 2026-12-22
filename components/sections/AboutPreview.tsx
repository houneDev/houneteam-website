'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import Reveal from '@/components/ui/Reveal'
import { ArrowRightIcon } from '@/components/ui/icons'

const VALUES = [
  { n: '01', titleKey: 'about.v1.title', descKey: 'about.v1.desc' },
  { n: '02', titleKey: 'about.v2.title', descKey: 'about.v2.desc' },
  { n: '03', titleKey: 'about.v3.title', descKey: 'about.v3.desc' },
] as const

export default function AboutPreview() {
  const { t } = useI18n()

  return (
    <section className="py-24 md:py-32 border-t border-hairline">
      <div className="max-w-[1240px] mx-auto px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
        <Reveal>
          <span className="tag">{t('about.kicker')}</span>
          <h2 className="display mt-5 text-[36px] md:text-[48px] text-white text-balance">{t('about.title')}</h2>
          <p className="mt-5 text-[17px] leading-[1.6] text-text-2 max-w-[34rem]">{t('about.desc')}</p>
          <Link href="/about/" className="btn-secondary mt-8">
            {t('about.btn')}
            <ArrowRightIcon />
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <ol className="grid gap-4">
            {VALUES.map((v) => (
              <li key={v.n} className="rounded-[24px] bg-violet-tint text-card-ink p-6 md:p-7 grid grid-cols-[auto_1fr] gap-x-5">
                <span className="font-display font-extrabold text-[28px] leading-none text-violet tabular">{v.n}</span>
                <div>
                  <h3 className="text-[18px] font-bold leading-snug">{t(v.titleKey)}</h3>
                  <p className="mt-2 text-[15px] leading-[1.55] text-card-muted">{t(v.descKey)}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
