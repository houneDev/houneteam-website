'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useI18n, type TranslationKey } from '@/lib/i18n'
import { LIVE_GAMES, SOON_GAMES, type Game } from '@/lib/games'
import StoreLinks from '@/components/ui/StoreLinks'
import Reveal from '@/components/ui/Reveal'
import { ArrowRightIcon } from '@/components/ui/icons'

function GameCard({ game, large }: { game: Game; large?: boolean }) {
  const { t } = useI18n()
  return (
    <article className="card-white h-full p-6 md:p-7 flex flex-col">
      <div className="flex items-center gap-4">
        <Image
          src={game.icon}
          alt={`${game.name} icon`}
          width={large ? 72 : 64}
          height={large ? 72 : 64}
          className={`${large ? 'w-[72px] h-[72px]' : 'w-16 h-16'} rounded-[18px] flex-shrink-0 no-drag`}
        />
        <div className="min-w-0">
          <p className="text-[12px] font-bold tracking-[0.08em] uppercase text-violet">{t(game.genreKey)}</p>
          <h3 className="mt-1 text-[20px] md:text-[22px] font-bold leading-tight text-card-ink">{game.name}</h3>
        </div>
      </div>
      <p className="mt-4 text-[15px] leading-[1.55] text-card-muted flex-1">
        {t(`game.${game.id}.desc` as TranslationKey)}
      </p>
      <div className="mt-6">
        <StoreLinks game={game} />
      </div>
    </article>
  )
}

export default function GamesShowcase() {
  const { t } = useI18n()
  const featured = LIVE_GAMES.slice(0, 2)
  const rest = LIVE_GAMES.slice(2)

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1240px] mx-auto px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-[640px]">
            <span className="tag">{t('games.kicker')}</span>
            <h2 className="display mt-5 text-[36px] md:text-[48px] text-white">{t('games.title')}</h2>
            <p className="mt-4 text-[17px] text-text-2">{t('games.desc')}</p>
          </div>
          <Link href="/games/" className="btn-secondary self-start md:self-auto">
            {t('games.all')}
            <ArrowRightIcon />
          </Link>
        </Reveal>

        <Reveal delay={0.06} className="mt-12 grid md:grid-cols-2 gap-4">
          {featured.map((g) => (
            <GameCard key={g.id} game={g} large />
          ))}
        </Reveal>
        <Reveal delay={0.1} className="mt-4 grid md:grid-cols-3 gap-4">
          {rest.map((g) => (
            <GameCard key={g.id} game={g} />
          ))}
        </Reveal>
        {SOON_GAMES.map((g) => (
          <Link
            key={g.id}
            href={`/games/#${g.id}`}
            className="mt-4 card-base p-5 md:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 transition-colors duration-150 hover:border-[rgba(255,255,255,0.18)]"
          >
            <Image src={g.icon} alt={`${g.name} icon`} width={64} height={64} className="w-16 h-16 rounded-[18px] flex-shrink-0 no-drag" />
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-bold tracking-[0.08em] uppercase text-lime">{t('game.badge.soon')} · {t('game.status.soon')}</p>
              <h3 className="mt-1 text-[20px] font-bold text-white">{g.name}</h3>
              <p className="mt-1 text-[15px] text-text-2">{t(`game.${g.id}.desc` as TranslationKey)}</p>
            </div>
            <span className="btn-secondary self-start sm:self-center flex-shrink-0">
              {t('games.more')}
              <ArrowRightIcon />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
