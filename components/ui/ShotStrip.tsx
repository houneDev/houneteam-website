import Image from 'next/image'
import { type Game, shotSrc } from '@/lib/games'

/**
 * Row of portrait phone screenshots. Same height for every shot, natural width.
 * Desktop: one row. Phones: horizontal swipe with scroll snap.
 */
export default function ShotStrip({ game, label }: { game: Game; label: string }) {
  if (!game.shots.length) return null
  return (
    <div
      className="shot-strip flex gap-3 md:gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 md:mx-0 md:px-0"
      role="list"
      aria-label={`${game.name}: ${label}`}
    >
      {game.shots.map((s, i) => (
        <div key={i} role="listitem" className="snap-start flex-shrink-0">
          <Image
            src={shotSrc(game, i)}
            alt={`${game.name} ${label} ${i + 1}`}
            width={s.w}
            height={s.h}
            loading="lazy"
            className="h-[300px] sm:h-[360px] md:h-[400px] w-auto rounded-[20px] border border-card-line bg-card-tint no-drag"
          />
        </div>
      ))}
    </div>
  )
}
