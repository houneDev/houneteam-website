'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useI18n, type TranslationKey } from '@/lib/i18n'
import { VISIBLE_GAMES, platformsOf } from '@/lib/games'
import { PLAY_DEV_URL } from '@/lib/site'
import ContactCTA from '@/components/sections/ContactCTA'
import StoreLinks from '@/components/ui/StoreLinks'
import ShotStrip from '@/components/ui/ShotStrip'
import Reveal from '@/components/ui/Reveal'
import { CheckIcon, GooglePlayIcon } from '@/components/ui/icons'

export default function GamesPage() {
  const { t } = useI18n()

  return (
    <>
      <header className="surface-violet">
        <div className="max-w-[1240px] mx-auto px-6 pt-32 pb-16 md:pt-40 md:pb-20">
          <Reveal>
            <span className="tag">{t('gamespage.kicker')}</span>
            <h1 className="display mt-6 text-[44px] md:text-[64px] text-white">{t('gamespage.title')}</h1>
            <p className="mt-4 text-[17px] md:text-[19px] text-white max-w-[36rem]">{t('gamespage.desc')}</p>
          </Reveal>
        </div>
      </header>

      <div className="max-w-[1240px] mx-auto px-6 py-16 md:py-24 flex flex-col gap-6">
        {VISIBLE_GAMES.map((g) => (
          <Reveal key={g.id}>
            <article id={g.id} className="card-white overflow-hidden">
              <div className="grid lg:grid-cols-[1.2fr_1fr]">
              <div className="p-6 md:p-10">
                <div className="flex items-center gap-5">
                  <Image
                    src={g.icon}
                    alt={`${g.name} icon`}
                    width={96}
                    height={96}
                    className="w-20 h-20 md:w-24 md:h-24 rounded-[22px] flex-shrink-0 no-drag"
                  />
                  <div className="min-w-0">
                    <p className="text-[12px] font-bold tracking-[0.08em] uppercase text-violet">
                      {t(g.genreKey)}
                      {g.status === 'soon' && (
                        <span className="ml-2 inline-flex items-center h-5 px-2 rounded-full bg-lime text-card-ink tracking-[0.06em]">
                          {t('game.badge.soon')}
                        </span>
                      )}
                    </p>
                    <h2 className="mt-1 text-[24px] md:text-[30px] font-bold leading-tight text-card-ink">{g.name}</h2>
                    <p className="mt-1 text-[14px] text-card-muted">
                      {platformsOf(g)}
                      {g.status === 'soon' && <> · {t('game.status.soon')}</>}
                    </p>
                  </div>
                </div>
                <p className="mt-6 text-[16px] leading-[1.6] text-card-muted max-w-[40rem]">
                  {t(`game.${g.id}.desc` as TranslationKey)}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  {g.status === 'soon' && !g.googlePlayUrl && !g.appStoreUrl ? (
                    <Link href={`/contact/?topic=beta&game=${g.id}`} className="btn-ink">
                      {t('game.soon.cta')}
                    </Link>
                  ) : (
                    <StoreLinks game={g} />
                  )}
                  {g.creditsUrl && (
                    <Link
                      href={g.creditsUrl + '/'}
                      className="text-[14px] text-card-muted underline underline-offset-4 decoration-card-line hover:text-card-ink transition-colors duration-150"
                    >
                      {t('game.credits')}
                    </Link>
                  )}
                </div>
              </div>

              <div className="bg-card-tint p-6 md:p-10 border-t lg:border-t-0 lg:border-l border-card-line">
                <h3 className="text-[13px] font-bold tracking-[0.08em] uppercase text-card-ink">{t('game.features')}</h3>
                <ul className="mt-5 flex flex-col gap-4">
                  {(['f1', 'f2', 'f3', 'f4'] as const).map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-violet text-white flex items-center justify-center">
                        <CheckIcon size={12} />
                      </span>
                      <span className="text-[15px] leading-snug text-card-ink">{t(`game.${g.id}.${f}` as TranslationKey)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              </div>
              <div className="px-6 md:px-10 py-6 md:py-8 border-t border-card-line">
                <ShotStrip game={g} label={t('game.screenshots')} />
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal>
          <div className="card-base p-6 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-[20px] font-bold text-white">{t('gamespage.more.title')}</h2>
              <p className="mt-2 text-[15px] text-text-2">{t('gamespage.more.desc')}</p>
            </div>
            <a href={PLAY_DEV_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-shrink-0">
              <GooglePlayIcon />
              {t('gamespage.more.btn')}
            </a>
          </div>
        </Reveal>
      </div>

      <ContactCTA />
    </>
  )
}
