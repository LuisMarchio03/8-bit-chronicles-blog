export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-5">
      <span className="grid grid-cols-4 gap-1" aria-hidden>
        {[...Array(16)].map((_, i) => (
          <span
            key={i}
            className={`w-3 h-3 ${i % 3 === 0 ? "bg-winebright" : "bg-bone/30"} animate-pulse`}
            style={{ animationDelay: `${i * 70}ms` }}
          />
        ))}
      </span>
      <p className="font-pixel text-[10px] text-bonedim">CARREGANDO FASE…</p>
    </div>
  )
}
