'use client'

import { type Game, isStoreLive } from '@/lib/games'
import { useI18n } from '@/lib/i18n'
import { AppleIcon, GooglePlayIcon } from './icons'

/** Store buttons for a game, ink pills for use inside white cards. */
export default function StoreLinks({ game }: { game: Game }) {
  const { t } = useI18n()
  return (
    <div className="flex flex-wrap gap-2">
      {game.googlePlayUrl && !isStoreLive(game, 'googlePlay') && (
        <span className="btn-ink !bg-card-tint !text-card-muted cursor-default" aria-label={`${game.name}: Google Play, ${t('game.store.soon')}`}>
          <GooglePlayIcon size={14} />
          Google Play · {t('game.store.soon')}
        </span>
      )}
      {isStoreLive(game, 'googlePlay') && (
        <a
          href={game.googlePlayUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ink"
          aria-label={`${game.name}: ${t('game.btn.play')}`}
        >
          <GooglePlayIcon size={14} />
          Google Play
        </a>
      )}
      {game.appStoreUrl && !isStoreLive(game, 'appStore') && (
        <span className="btn-ink !bg-card-tint !text-card-muted cursor-default" aria-label={`${game.name}: App Store, ${t('game.store.soon')}`}>
          <AppleIcon size={14} />
          App Store · {t('game.store.soon')}
        </span>
      )}
      {isStoreLive(game, 'appStore') && (
        <a
          href={game.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ink"
          aria-label={`${game.name}: ${t('game.btn.appstore')}`}
        >
          <AppleIcon size={14} />
          App Store
        </a>
      )}
    </div>
  )
}

/** Small store glyphs, the site's signature mark for where a game is available. */
export function StoreMarks({ game, className = '' }: { game: Game; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {game.googlePlayUrl && (
        <span title="Google Play" className="inline-flex">
          <GooglePlayIcon size={14} />
          <span className="sr-only">Google Play</span>
        </span>
      )}
      {game.appStoreUrl && (
        <span title="App Store" className="inline-flex">
          <AppleIcon size={14} />
          <span className="sr-only">App Store</span>
        </span>
      )}
    </span>
  )
}
