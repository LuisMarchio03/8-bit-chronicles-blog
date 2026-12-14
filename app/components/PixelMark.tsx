/** Marca pixel 8×8 (o "8" em degraus) — a alma 8-bit como acento. */
const ON = new Set([
  1, 2, 3, 4, 5, 6, 8, 15, 16, 23, 25, 26, 27, 28, 29, 30,
  33, 38, 40, 47, 49, 50, 51, 52, 53, 54,
])

export default function PixelMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <span className={`grid grid-cols-8 grid-rows-8 gap-[1px] shrink-0 ${className}`} aria-hidden>
      {[...Array(64)].map((_, i) => (
        <span key={i} className={ON.has(i) ? (i % 9 === 0 ? "bg-winebright" : "bg-bone") : "bg-transparent"} />
      ))}
    </span>
  )
}
