/**
 * Layout wrapper for content blocks. Content is always visible in the static HTML:
 * no scroll-triggered entrances, so nothing depends on JavaScript to appear.
 * The only load animation on the site is the hero's CSS fade (`.enter` in globals.css).
 */
export default function Reveal({
  children,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  return <div className={className}>{children}</div>
}
