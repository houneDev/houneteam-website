// Single source of truth for the game catalogue.
// Hero, home showcase, /games page and metadata all read from here.
// Texts live in lib/i18n.tsx under `game.<id>.*`.

export type GameId = 'lumo' | 'snow' | 'jellyjam' | 'sortery' | 'arrownights' | 'justatire' | 'harvestsorter'

export type Shot = { w: number; h: number }

export type Game = {
  id: GameId
  name: string
  icon: string
  /** Short genre label key, e.g. `genre.puzzle` */
  genreKey: 'genre.idle' | 'genre.arcade' | 'genre.puzzle' | 'genre.merge' | 'genre.sort' | 'genre.destruction'
  /** `soon` = announced, not on the stores yet */
  status: 'live' | 'soon'
  /** Platforms planned for a `soon` game (live games derive them from store links) */
  plannedPlatforms?: string
  googlePlayUrl?: string
  appStoreUrl?: string
  /** Store buttons are clickable only when the store page is open; otherwise "Coming soon" is shown. Default true. */
  googlePlayLive?: boolean
  appStoreLive?: boolean
  /** Prepared but not shown anywhere on the site yet */
  hidden?: boolean
  creditsUrl?: string
  /** Phone screenshots, served from /game/shots/<id>/<n>.webp (n from 1), portrait */
  shots: Shot[]
}

const portrait = (h: number, n = 4): Shot[] => Array.from({ length: n }, () => ({ w: 540, h }))

export const GAMES: Game[] = [
  {
    id: 'lumo',
    name: 'Lumo Idle Park',
    icon: '/game/game-icon.png',
    genreKey: 'genre.idle',
    status: 'live',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.lumoidlepark',
    appStoreUrl: 'https://apps.apple.com/app/id6762716081',
    creditsUrl: '/games/lumo/credits',
    shots: portrait(1169),
  },
  {
    id: 'snow',
    name: 'Lumo Snow Rush',
    icon: '/game/snow-rush-icon.png',
    genreKey: 'genre.arcade',
    status: 'live',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.lumosnowrush',
    appStoreUrl: 'https://apps.apple.com/app/id6766104998',
    shots: portrait(1169),
  },
  {
    id: 'jellyjam',
    name: 'Jellyjam',
    icon: '/game/jellyjam-icon.png',
    genreKey: 'genre.merge',
    status: 'live',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.jellyjam',
    shots: portrait(1166),
  },
  {
    id: 'sortery',
    name: 'Sortery',
    icon: '/game/sortery-icon.png',
    genreKey: 'genre.sort',
    status: 'live',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.sortery',
    shots: [...portrait(1203, 3), { w: 540, h: 1112 }],
  },
  {
    id: 'arrownights',
    name: 'Arrow Nights',
    icon: '/game/arrow-nights-icon.png',
    genreKey: 'genre.puzzle',
    status: 'live',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.arrownights',
    shots: [...portrait(960, 3), { w: 540, h: 955 }],
  },
  {
    id: 'justatire',
    name: 'Just a Tire',
    icon: '/game/just-a-tire-icon.png',
    genreKey: 'genre.destruction',
    status: 'soon',
    plannedPlatforms: 'Android',
    shots: portrait(960),
  },
  {
    id: 'harvestsorter',
    name: 'Harvest Sorter',
    icon: '/game/harvest-sorter-icon.png',
    genreKey: 'genre.puzzle',
    status: 'soon',
    plannedPlatforms: 'iOS · Android',
    // Turn each store on separately once its page opens (check the link first)
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.houneteam.harvestsorter',
    googlePlayLive: false,
    appStoreUrl: 'https://apps.apple.com/app/id6853107238',
    appStoreLive: false,
    shots: portrait(960),
  },
]

/** Games shown on the site (prepared-but-hidden ones are left out everywhere) */
export const VISIBLE_GAMES = GAMES.filter((g) => !g.hidden)
export const LIVE_GAMES = VISIBLE_GAMES.filter((g) => g.status === 'live')
export const SOON_GAMES = VISIBLE_GAMES.filter((g) => g.status === 'soon')

export const isStoreLive = (game: Game, store: 'googlePlay' | 'appStore') =>
  store === 'googlePlay'
    ? Boolean(game.googlePlayUrl) && game.googlePlayLive !== false
    : Boolean(game.appStoreUrl) && game.appStoreLive !== false

export function platformsOf(game: Game): string {
  if (game.status === 'soon') return game.plannedPlatforms ?? ''
  const p: string[] = []
  if (game.appStoreUrl) p.push('iOS')
  if (game.googlePlayUrl) p.push('Android')
  return p.join(' · ')
}

export const shotSrc = (game: Game, i: number) => `/game/shots/${game.id}/${i + 1}.webp`

/** Number of games on the stores (announced games are not counted) */
export const GAME_COUNT = LIVE_GAMES.length
