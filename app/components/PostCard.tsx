import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Post } from "@/lib/posts"
import { formatDate } from "@/lib/posts"
import { readingTime } from "@/lib/post-utils"
import PixelSprite, { type SpriteName } from "./PixelSprite"

const CATEGORY_SPRITE: Record<string, SpriteName> = {
  Games: "joystick",
  Tech: "sword",
  DevLog: "cartridge",
}

/**
 * Linha do índice como ficha de arcade: slot numerado, cursor de seleção
 * no hover, sprite da categoria que acende e título que avança em degraus.
 */
export default function PostCard({ post, index }: { post: Post; index?: number }) {
  const minutes = readingTime(post.content)
  return (
    <Link
      href={`/post/${post.id}`}
      className="post-row group grid grid-cols-[auto_1fr_auto] items-start gap-4 sm:gap-7 border-t-2 border-bone/15 px-3 sm:px-5 py-6 sm:py-7"
    >
      <span className="flex flex-col items-center gap-2.5 pt-1">
        <span className="slot-num font-pixel text-[10px] border-2 border-bone/40 px-2 py-2 text-bone tabular-nums">
          {index !== undefined ? String(index + 1).padStart(2, "0") : "▚"}
        </span>
        <PixelSprite
          name={CATEGORY_SPRITE[post.category] ?? "star"}
          className="row-sprite w-6 h-6 text-bone"
        />
      </span>
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bonedim">
          <span className="font-pixel text-[8px] text-bone bg-wine px-2 py-1.5">
            {post.category}
          </span>
          <span>{formatDate(post.date)}</span>
          <span className="font-vt text-base normal-case tracking-normal text-phosphor">
            {minutes} min de leitura
          </span>
        </span>
        <span className="row-title block font-display text-2xl sm:text-4xl leading-[1.08] mt-3.5 text-bone">
          <span className="row-cursor text-winebright mr-2 text-[0.6em] align-middle" aria-hidden>
            ▶
          </span>
          {post.title}
        </span>
        <span className="block mt-3 text-bonedim leading-relaxed max-w-3xl line-clamp-2">
          {post.description}
        </span>
        {post.tags.length > 0 && (
          <span className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-bone/50">
            {post.tags.slice(0, 5).map((t) => (
              <span key={t}>#{t}</span>
            ))}
          </span>
        )}
      </span>
      <ArrowUpRight className="row-arrow w-6 h-6 sm:w-8 sm:h-8 mt-2 text-bone/70" aria-hidden />
    </Link>
  )
}
