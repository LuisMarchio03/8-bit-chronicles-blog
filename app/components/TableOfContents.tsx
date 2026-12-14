import type { TocEntry } from "@/lib/post-utils"

export default function TableOfContents({ toc }: { toc: TocEntry[] }) {
  if (toc.length < 2) return null
  return (
    <nav aria-label="Sumário" className="rpg-window-thin p-5 sm:p-6 my-10">
      <p className="font-pixel text-[10px] text-winebright mb-4">{"// NESTE POST"}</p>
      <ol className="space-y-2">
        {toc.map((entry, i) => (
          <li key={entry.id} className={entry.level === 3 ? "ml-8" : ""}>
            <a href={`#${entry.id}`} className="menu-link group flex items-baseline gap-3 text-bonedim hover:text-bone ml-4">
              <span className="font-mono text-xs text-winebright tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="border-b border-transparent group-hover:border-winebright transition-colors">
                {entry.text}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
