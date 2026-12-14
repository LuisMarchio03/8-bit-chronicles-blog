import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getPostsByCategory, getSeriesGroups } from "@/lib/posts"
import { CATEGORIES } from "@/lib/categories"
import PostCard from "../../components/PostCard"
import PixelSprite, { type SpriteName } from "../../components/PixelSprite"

const CATEGORY_SPRITE: Record<string, SpriteName> = {
  Games: "joystick",
  Tech: "sword",
  DevLog: "cartridge",
}

export const dynamicParams = false

export function generateStaticParams() {
  return CATEGORIES.map(({ slug }) => ({ slug }))
}

const BLURB: Record<string, string> = {
  Games: "Reviews sem spoiler e o que vale o seu tempo — jogado, não copiado de release.",
  Tech: "Arquitetura, backend e cloud: o que funciona, o que custa e o que eu aprendi errando.",
  DevLog: "Diário de bordo dos projetos: Aloy, BrigidAI e Order Pipeline, decisão por decisão.",
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const category = CATEGORIES.find((c) => c.slug === slug)
  if (!category) return { title: "Categoria não encontrada" }
  return {
    title: category.label,
    description: BLURB[category.label],
    alternates: { canonical: `/category/${slug}` },
    openGraph: { title: `${category.label} — 8-Bit Chronicles`, description: BLURB[category.label] },
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = CATEGORIES.find((c) => c.slug === slug)
  if (!category) notFound()

  const groups = getSeriesGroups(category.label)
  if (groups.length === 0) notFound()
  const total = getPostsByCategory(category.label).length
  const showHeadings = groups.length > 1
  let counter = 0

  return (
    <div className="pt-10 sm:pt-14">
      <Link
        href="/"
        className="menu-link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-bonedim hover:text-bone ml-4"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar ao índice
      </Link>
      <p className="font-pixel text-[9px] uppercase text-bonedim mt-10 flex items-center gap-3">
        <PixelSprite name={CATEGORY_SPRITE[category.label]} className="w-7 h-7 text-winebright" />
        World {CATEGORIES.findIndex((c) => c.slug === slug) + 1} — selecione a fase
      </p>
      <h1 className="font-display leading-[1.02] mt-5 text-6xl sm:text-8xl">
        {category.label}
        <span className="text-winebright">.</span>
      </h1>
      <p className="mt-5 text-lg text-bonedim max-w-2xl leading-relaxed">{BLURB[category.label]}</p>
      <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-bonedim">
        <span className="font-pixel text-[9px] text-winebright mr-3 blink-soft">▶ SELECT</span>
        {total} {total === 1 ? "fase" : "fases"}
      </p>

      {groups.map((group) => (
        <section key={group.slug ?? "ungrouped"} className="reveal mt-16">
          {showHeadings && (
            <h2 className="font-display text-3xl sm:text-5xl leading-none mb-2">
              <span className="text-outline">{group.label}</span>
              <span className="font-mono text-sm text-winebright align-top ml-4">
                {group.posts.length}
              </span>
            </h2>
          )}
          <div className="border-b-2 border-bone/15">
            {group.posts.map((post) => (
              <PostCard key={post.id} post={post} index={counter++} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
