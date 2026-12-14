import Link from "next/link"
import { CATEGORIES } from "@/lib/categories"

export default function NavMenu() {
  return (
    <nav aria-label="Categorias" className="flex items-center gap-2 sm:gap-8">
      {CATEGORIES.map(({ label, slug }, i) => (
        <Link
          key={slug}
          href={`/category/${slug}`}
          className="menu-link group font-mono text-[9px] sm:text-xs uppercase tracking-[0.08em] sm:tracking-[0.22em] whitespace-nowrap text-bone/80 hover:text-bone ml-2.5 sm:ml-4"
        >
          <span className="hidden sm:inline font-pixel text-[8px] text-winebright mr-2 align-middle">0{i + 1}</span>
          <span className="border-b-2 border-transparent group-hover:border-winebright pb-0.5 transition-colors">
            {label}
          </span>
        </Link>
      ))}
    </nav>
  )
}
