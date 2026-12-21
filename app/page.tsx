import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { getAllPosts, getPostsByCategory, formatDate } from "@/lib/posts"
import { CATEGORIES } from "@/lib/categories"
import { readingTime } from "@/lib/post-utils"
import { LINKS } from "@/lib/site"
import PostCard from "./components/PostCard"
import PixelSprite, { type SpriteName } from "./components/PixelSprite"

const CATEGORY_SPRITE: Record<string, SpriteName> = {
  Games: "joystick",
  Tech: "sword",
  DevLog: "cartridge",
}

const HOME_POSTS_PER_CATEGORY = 4

export default function Home() {
  const all = getAllPosts()
  const featured = all[0]

  return (
    <div>
      {/* ---------- HERO ---------- */}
      <section className="crt rpg-window dither relative mt-8 sm:mt-12 px-5 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-12 overflow-hidden">
        <div className="relative flex items-center justify-between gap-4 border-b-2 border-bone/20 pb-4 mb-10">
          <span className="font-pixel text-[8px] sm:text-[9px] uppercase text-bonedim">
            <span className="text-winebright mr-2">▚</span>8-Bit Chronicles — tela inicial
          </span>
          <span className="flex items-center gap-3" aria-hidden>
            <PixelSprite name="ghost" className="w-5 h-5 text-bone/50" />
            <PixelSprite name="star" className="w-5 h-5 text-amber2" />
            <PixelSprite name="heart" className="w-5 h-[18px] text-winebright" />
          </span>
        </div>
        <span className="pixel-field absolute inset-0 pointer-events-none" aria-hidden>
          <i style={{ left: "92%", top: "18%" }} />
          <i style={{ left: "84%", top: "64%", animationDelay: "-4s" }} />
          <i style={{ left: "64%", top: "8%", animationDelay: "-7s" }} />
          <i style={{ left: "4%", top: "78%", animationDelay: "-2s" }} />
        </span>
        <span aria-hidden className="hidden lg:block absolute right-6 top-24 font-display text-[19rem] leading-none text-outline opacity-20 select-none pointer-events-none">8</span>
        <p className="relative flex items-center gap-3 font-pixel text-[8px] sm:text-[10px] uppercase leading-relaxed text-bonedim">
          <span className="inline-block w-10 h-[3px] bg-winebright shrink-0" />
          Blog técnico &amp; pessoal — Luís Gabriel Marchió Batista
        </p>
        <h1 className="relative font-display leading-[1.05] mt-8 text-[15.5vw] sm:text-[6.8rem] lg:text-[8.4rem]">
          <span className="mask-line"><span>8-Bit</span></span>
          <span className="mask-line"><span className="text-outline">Chronicles</span></span>
          <span className="mask-line"><span className="text-winebright">Sem filtro.</span></span>
        </h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <p className="text-lg sm:text-xl leading-relaxed text-bonedim max-w-2xl">
            Backend, arquitetura e cloud escritos por quem constrói:{" "}
            <strong className="text-bone">DevLogs de projetos reais</strong> (network-services, Aloy, BrigidAI,
            Order Pipeline), engenharia explicada sem enrolação e, de vez em quando, um jogo
            que merece o seu tempo.
          </p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href="#indice"
              className="arcade-btn bg-bone text-ink hover:bg-winebright hover:text-bone"
            >
              <span className="btn-cursor" aria-hidden>▶</span> Ler os posts <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href={LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="arcade-btn bg-ink text-bone hover:bg-wine"
            >
              <span className="btn-cursor" aria-hidden>▶</span> Canal Camada Nula <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div className="relative mt-12 border-t-2 border-bone/20 pt-6 grid gap-6 sm:grid-cols-[auto_1fr_1fr] sm:items-center">
          <p className="font-pixel text-[10px] text-winebright blink-soft">▶ PRESS START</p>
          <div>
            <p className="hud-label text-bonedim mb-2">
              HP · <span className="text-bone">{all.length} posts</span>
            </p>
            <div className="hud-bar text-winebright" aria-hidden><i style={{ width: "100%" }} /></div>
          </div>
          <div>
            <p className="hud-label text-bonedim mb-2">
              XP · atualizado em <span className="text-bone">{formatDate(featured.date)}</span>
            </p>
            <div className="hud-bar text-phosphor" aria-hidden><i style={{ width: "72%" }} /></div>
          </div>
        </div>
      </section>

      {/* ---------- DESTAQUE ---------- */}
      <section className="reveal rpg-window relative mt-14 overflow-hidden">
        <div className="cart-ridge" aria-hidden />
        <span className="sticker absolute top-9 right-5 z-10 text-[10px]">World 1-1 · Mais recente</span>
        <div className="grid lg:grid-cols-2">
          <div className="p-6 sm:p-10 flex flex-col justify-center order-2 lg:order-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bonedim">
              <span className="text-bone bg-wine px-2 py-0.5 mr-3">{featured.category}</span>
              {formatDate(featured.date)} · {readingTime(featured.content)} min de leitura
            </p>
            <h2 className="font-display text-4xl sm:text-5xl leading-[0.98] mt-5">
              <Link href={`/post/${featured.id}`} className="hover:text-winebright transition-colors">
                {featured.title}
              </Link>
            </h2>
            <p className="mt-5 text-bonedim leading-relaxed">{featured.description}</p>
            <Link
              href={`/post/${featured.id}`}
              className="arcade-btn mt-8 w-fit bg-winebright text-bone hover:bg-bone hover:text-ink"
            >
              <span className="btn-cursor" aria-hidden>▶</span> Ler agora <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="crt crt-soft relative order-1 lg:order-2 min-h-56 lg:min-h-full bg-wine overflow-hidden">
            {featured.coverImage?.startsWith("/") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={featured.coverImage}
                alt={`Capa de ${featured.title}`}
                className="absolute inset-0 h-full w-full object-cover grayscale-[0.25] contrast-105"
              />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center font-display text-[10rem] leading-none text-bone/15 select-none" aria-hidden>
                8
              </span>
            )}
            <span className="absolute bottom-4 left-4 sticker sticker-bone text-[10px]">
              {featured.category}
            </span>
          </div>
        </div>
      </section>

      {/* ---------- ÍNDICE POR CATEGORIA ---------- */}
      <div id="indice" className="scroll-mt-24">
        {CATEGORIES.map(({ label, slug }, ci) => {
          const categoryPosts = getPostsByCategory(label)
          if (categoryPosts.length === 0) return null
          const recent = categoryPosts.slice(0, HOME_POSTS_PER_CATEGORY)
          return (
            <section key={slug} className="reveal mt-20">
              <div className="flex items-end justify-between gap-4 mb-2">
                <div>
                  <p className="font-pixel text-[9px] uppercase text-bonedim mb-3 flex items-center gap-3">
                    <PixelSprite name={CATEGORY_SPRITE[label]} className="w-6 h-6 text-winebright" />
                    World {ci + 1} — {categoryPosts.length} {categoryPosts.length === 1 ? "fase" : "fases"}
                  </p>
                  <h2 className="font-display text-5xl sm:text-7xl leading-[1.02]">
                    {label}
                    <span className="text-winebright">.</span>
                  </h2>
                </div>
                <Link
                  href={`/category/${slug}`}
                  className="hidden sm:inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.15em] text-bonedim hover:text-bone border-b-2 border-winebright pb-1"
                >
                  Todos os {categoryPosts.length} <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="border-b border-bone/15">
                {recent.map((post, i) => (
                  <PostCard key={post.id} post={post} index={i} />
                ))}
              </div>
              <Link
                href={`/category/${slug}`}
                className="sm:hidden mt-5 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.15em] border-b-2 border-winebright pb-1"
              >
                Ver todos os {categoryPosts.length} posts <ArrowUpRight className="w-4 h-4" />
              </Link>
            </section>
          )
        })}
      </div>
    </div>
  )
}
