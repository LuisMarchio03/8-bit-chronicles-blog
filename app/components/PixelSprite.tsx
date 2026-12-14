/**
 * Sprites 8-bit desenhados à mão em grade de pixels (SVG, sem imagem externa).
 * "X" = pixel aceso na cor atual (currentColor). Acentos decorativos apenas.
 */
const SPRITES: Record<string, string[]> = {
  heart: [
    ".XX.XX.",
    "XXXXXXX",
    "XXXXXXX",
    ".XXXXX.",
    "..XXX..",
    "...X...",
  ],
  star: [
    "...X...",
    "...X...",
    ".XXXXX.",
    "XXXXXXX",
    ".XXXXX.",
    ".XX.XX.",
    "XX...XX",
  ],
  coin: [
    ".XXXX.",
    "XX..XX",
    "X.XX.X",
    "X.XX.X",
    "X.XX.X",
    "XX..XX",
    ".XXXX.",
  ],
  joystick: [
    "...XX...",
    "...XX...",
    "..XXXX..",
    "...XX...",
    "...XX...",
    ".XXXXXX.",
    "XXXXXXXX",
    "XXXXXXXX",
  ],
  sword: [
    "......XX",
    ".....XXX",
    "....XX..",
    "...XX...",
    "X.XX....",
    ".XX.....",
    "XX.X....",
    "X...X...",
  ],
  cartridge: [
    ".XXXXXX.",
    "X......X",
    "X.XXXX.X",
    "X.X..X.X",
    "X.XXXX.X",
    "X......X",
    "XXXXXXXX",
    ".X.X.X..",
  ],
  ghost: [
    ".XXXXXX.",
    "XXXXXXXX",
    "XX.XX.XX",
    "XXXXXXXX",
    "XXXXXXXX",
    "XXXXXXXX",
    "X.XX.XX.",
  ],
}

export type SpriteName = keyof typeof SPRITES

export default function PixelSprite({
  name,
  className = "w-5 h-5",
}: {
  name: SpriteName
  className?: string
}) {
  const rows = SPRITES[name]
  const h = rows.length
  const w = rows[0].length
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={`shrink-0 ${className}`}
      shapeRendering="crispEdges"
      aria-hidden
      focusable="false"
    >
      {rows.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "X" ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill="currentColor" />
          ) : null,
        ),
      )}
    </svg>
  )
}
