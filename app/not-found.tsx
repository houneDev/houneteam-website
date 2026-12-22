'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import Reveal from '@/components/ui/Reveal'

export default function NotFound() {
  const { t } = useI18n()

  return (
    <div className="surface-violet min-h-[100svh] flex items-center justify-center px-6">
      <Reveal className="text-center max-w-md">
        <p className="display text-[96px] md:text-[128px] text-white">404</p>
        <h1 className="mt-4 text-[24px] font-bold text-white">{t('notfound.title')}</h1>
        <p className="mt-3 text-[16px] leading-[1.6] text-white">{t('notfound.desc')}</p>
        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <Link href="/" className="btn-primary">
            {t('notfound.btn1')}
          </Link>
          <Link href="/games/" className="btn-frost">
            {t('notfound.btn2')}
          </Link>
        </div>
      </Reveal>
    </div>
  )
}
