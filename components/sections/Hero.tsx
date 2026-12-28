'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useI18n } from '@/lib/i18n'
import { GAME_COUNT, LIVE_GAMES, SOON_GAMES } from '@/lib/games'
import { StoreMarks } from '@/components/ui/StoreLinks'

// Objects from the Lumo games, gathered around the game card. Decorative only.
// `front` sits over the card, the rest behind it. Smaller and fewer on phones.
const FLOATERS = [
  { src: '/game/lumo-coin.png', w: 252, h: 221, cls: 'w-[56px] sm:w-[76px] -top-8 -left-3 sm:-top-10 sm:-left-12', front: true, delay: '-1s' },
  { src: '/game/suna-dokei.png', w: 183, h: 259, cls: 'w-[34px] sm:w-[44px] -top-12 right-10 sm:-top-14 sm:right-14', delay: '-2.4s', slow: true },
  { src: '/game/conv.png', w: 167, h: 167, cls: 'hidden sm:block w-[120px] top-[22%] -right-20', delay: '-0.6s', slow: true },
  { src: '/game/gem.png', w: 88, h: 85, cls: 'hidden sm:block w-[46px] bottom-[22%] -right-8', front: true, delay: '-3.1s' },
  { src: '/game/gem-pile.png', w: 295, h: 173, cls: 'hidden sm:block w-[78px] top-[48%] -left-20', delay: '-1.8s' },
  { src: '/game/fruit4.png', w: 167, h: 167, cls: 'w-[36px] sm:w-[46px] -bottom-6 sm:-bottom-8 left-10', front: true, delay: '-0.2s', slow: true },
  { src: '/game/box.png', w: 167, h: 167, cls: 'w-[44px] sm:w-[56px] -bottom-7 sm:-bottom-9 right-[26%]', front: true, delay: '-2.8s' },
]

export default function Hero() {
  const { t } = useI18n()

  return (
    <section className="surface-violet relative overflow-hidden">
      <div className="relative max-w-[1240px] mx-auto px-6 pt-28 pb-20 md:pt-36 md:pb-28 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-16 items-center">
        {/* Text */}
        <div className="enter">
          <h1>
            <span className="logo block text-[96px] sm:text-[128px] !leading-[0.9] text-white" aria-hidden="true">
              houne
              <br />
              team
            </span>
            <span className="sr-only">
              HouneTeam: {t('hero.title1')} {t('hero.title2')}
            </span>
          </h1>
          <p className="mt-6">
            <span className="inline-flex items-center h-11 px-5 rounded-full bg-white text-violet display text-[18px] sm:text-[22px] !leading-none">
              {t('hero.pill')}
            </span>
          </p>
          <p className="mt-6 text-white text-[17px] md:text-[19px] leading-[1.5] max-w-[36rem]">
            {t('hero.desc')}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/games/" className="btn-primary">
              {t('hero.btn.games')}
            </Link>
            <Link href="/contact/?topic=partnership" className="btn-frost">
              {t('hero.btn.partner')}
            </Link>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="sr-only">{t('hero.stat1.label')}</dt>
              <dd className="font-display font-extrabold text-[32px] leading-none tabular">{GAME_COUNT}</dd>
              <dd className="mt-2 text-[13px] text-white">{t('hero.stat1.label')}</dd>
            </div>
            <div>
              <dt className="sr-only">{t('hero.stat2.label')}</dt>
              <dd className="font-display font-extrabold text-[32px] leading-none">JP</dd>
              <dd className="mt-2 text-[13px] text-white">{t('hero.stat2.label')}</dd>
            </div>
            <div>
              <dt className="sr-only">{t('hero.stat3.label')}</dt>
              <dd className="font-display font-extrabold text-[32px] leading-none">iOS · Android</dd>
              <dd className="mt-2 text-[13px] text-white">{t('hero.stat3.label')}</dd>
            </div>
          </dl>
        </div>

        {/* Game shelf with Lumo objects around it. Stacks under the text below lg, full width. */}
        <div className="enter enter-2 relative w-full max-w-[560px] mx-auto lg:max-w-none">
          {FLOATERS.map((f) => (
            <Image
              key={f.src}
              src={f.src}
              alt=""
              aria-hidden="true"
              width={f.w}
              height={f.h}
              draggable={false}
              loading="eager"
              className={`floater ${f.slow ? 'floater-slow' : ''} absolute h-auto no-drag pointer-events-none ${f.front ? 'z-20' : 'z-0'} ${f.cls}`}
              style={{ animationDelay: f.delay }}
            />
          ))}

          <div className="card-white relative z-10 p-3 sm:p-4">
            <p className="px-3 pt-2 pb-3 text-[12px] font-bold tracking-[0.08em] uppercase text-violet">
              {t('hero.shelf.label')}
            </p>
            <ul className="flex flex-col">
              {LIVE_GAMES.map((g) => (
                <li key={g.id}>
                  <Link
                    href={`/games/#${g.id}`}
                    className="group flex items-center gap-4 p-3 rounded-2xl transition-colors duration-150 hover:bg-card-tint"
                  >
                    <Image
                      src={g.icon}
                      alt=""
                      width={56}
                      height={56}
                      priority
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-[14px] flex-shrink-0 no-drag"
                    />
                    <span className="flex-1 min-w-0">
                      <span className="block text-[16px] font-semibold text-card-ink truncate">{g.name}</span>
                      <span className="block text-[13px] text-card-muted truncate">{t(g.genreKey)}</span>
                    </span>
                    <StoreMarks game={g} className="text-card-muted group-hover:text-card-ink transition-colors duration-150" />
                  </Link>
                </li>
              ))}
            </ul>
            {SOON_GAMES.map((g) => (
              <Link
                key={g.id}
                href={`/games/#${g.id}`}
                className="mt-1 flex items-center gap-4 p-3 rounded-2xl border border-dashed border-card-line transition-colors duration-150 hover:bg-card-tint"
              >
                <Image src={g.icon} alt="" width={56} height={56} priority className="w-12 h-12 sm:w-14 sm:h-14 rounded-[14px] flex-shrink-0 no-drag" />
                <span className="flex-1 min-w-0">
                  <span className="block text-[16px] font-semibold text-card-ink truncate">{g.name}</span>
                  <span className="block text-[13px] text-card-muted truncate">{t('game.status.soon')}</span>
                </span>
                <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-violet">{t('game.badge.soon')}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
