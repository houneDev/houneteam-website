'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import { EMAIL, LINKEDIN_URL, MAILTO } from '@/lib/site'
import Reveal from '@/components/ui/Reveal'
import { LinkedInIcon, MailIcon } from '@/components/ui/icons'

export default function ContactCTA() {
  const { t } = useI18n()

  return (
    <section id="contact" className="pb-24 md:pb-32">
      <div className="max-w-[1240px] mx-auto px-6">
        <Reveal className="surface-violet rounded-[28px] px-6 py-12 md:px-16 md:py-16 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div className="max-w-[640px]">
            <span className="tag">{t('contact.kicker')}</span>
            <h2 className="display mt-5 text-[34px] md:text-[44px] text-white text-balance">{t('contact.title')}</h2>
            <p className="mt-4 text-[17px] leading-[1.55] text-white">{t('contact.desc')}</p>
            <a href={MAILTO} className="mt-4 inline-block text-[15px] font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white">
              {EMAIL}
            </a>
          </div>
          <div className="flex flex-wrap md:flex-col gap-3 md:min-w-[220px]">
            <Link href="/contact/?topic=partnership" className="btn-primary">
              <MailIcon />
              {t('contact.btn.touch')}
            </Link>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn-frost">
              <LinkedInIcon />
              {t('contact.btn.linkedin')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
