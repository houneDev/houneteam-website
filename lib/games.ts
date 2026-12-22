// Single source of truth for the game catalogue.
// Hero, home showcase, /games page and metadata all read from here.
// Texts live in lib/i18n.tsx under `game.<id>.*`.

export type GameId = 'lumo' | 'snow' | 'jellyjam' | 'arrownights' | 'sortery'

export type Game = {
  id: GameId
  name: string
  icon: string
  /** Short genre label key, e.g. `genre.puzzle` */
  genreKey: 'genre.idle' | 'genre.arcade' | 'genre.puzzle' | 'genre.merge' | 'genre.sort'
  googlePlayUrl?: string
  appStoreUrl?: string
  creditsUrl?: string
}

export const GAMES: Game[] = [
  {
    id: 'lumo',
    name: 'Lumo Idle Park',
    icon: '/game/game-icon.png',
    genreKey: 'genre.idle',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.lumoidlepark',
    appStoreUrl: 'https://apps.apple.com/app/id6762716081',
    creditsUrl: '/games/lumo/credits',
  },
  {
    id: 'snow',
    name: 'Lumo Snow Rush',
    icon: '/game/snow-rush-icon.png',
    genreKey: 'genre.arcade',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.lumosnowrush',
    appStoreUrl: 'https://apps.apple.com/app/id6766104998',
  },
  {
    id: 'jellyjam',
    name: 'Jellyjam',
    icon: '/game/jellyjam-icon.png',
    genreKey: 'genre.merge',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.jellyjam',
  },
  {
    id: 'sortery',
    name: 'Sortery',
    icon: '/game/sortery-icon.png',
    genreKey: 'genre.sort',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.sortery',
  },
  {
    id: 'arrownights',
    name: 'Arrow Nights',
    icon: '/game/arrow-nights-icon.png',
    genreKey: 'genre.puzzle',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.arrownights',
  },
]

export function platformsOf(game: Game): string {
  const p: string[] = []
  if (game.appStoreUrl) p.push('iOS')
  if (game.googlePlayUrl) p.push('Android')
  return p.join(' · ')
}

export const GAME_COUNT = GAMES.length
