import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import type { Post } from "@/lib/posts"

export default function PostNav({ prev, next }: { prev?: Post; next?: Post }) {
  return (
    <div className="rpg-window-thin mt-14 grid sm:grid-cols-2 overflow-hidden">
      {prev ? (
        <Link href={`/post/${prev.id}`} className="group p-6 hover:bg-wine transition-colors">
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bonedim group-hover:text-bone">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Fase seguinte
          </span>
          <span className="block font-display text-xl sm:text-2xl leading-tight mt-3">{prev.title}</span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
      {next ? (
        <Link
          href={`/post/${next.id}`}
          className="group p-6 text-right border-t-2 sm:border-t-0 sm:border-l-2 border-bone/15 hover:bg-wine transition-colors"
        >
          <span className="flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-bonedim group-hover:text-bone">
            Fase anterior <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
          <span className="block font-display text-xl sm:text-2xl leading-tight mt-3">{next.title}</span>
        </Link>
      ) : (
        <span className="hidden sm:block" />
      )}
    </div>
  )
}
