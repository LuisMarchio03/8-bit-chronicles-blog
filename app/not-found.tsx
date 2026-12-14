import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <p className="font-pixel text-[10px] text-winebright mb-6">{"// ERRO 404"}</p>
      <h1 className="font-display leading-[0.9] text-7xl sm:text-9xl">
        Game<span className="text-outline block">Over</span>
      </h1>
      <p className="mt-8 text-lg text-bonedim max-w-md">
        A página que você procura está em outro castelo — ou nunca existiu.
      </p>
      <Link
        href="/"
        className="mt-10 bg-winebright text-bone font-mono text-xs font-bold uppercase tracking-[0.15em] px-8 py-4 pixel-corners hover:bg-bone hover:text-ink transition-colors"
      >
        [ Inserir moeda — voltar ao índice ]
      </Link>
    </div>
  )
}
