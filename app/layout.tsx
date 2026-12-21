import "@fontsource/anton/latin.css"
import "@fontsource/anton/latin-ext.css"
import "@fontsource/archivo/latin-400.css"
import "@fontsource/archivo/latin-ext-400.css"
import "@fontsource/archivo/latin-500.css"
import "@fontsource/archivo/latin-ext-500.css"
import "@fontsource/archivo/latin-700.css"
import "@fontsource/archivo/latin-ext-700.css"
import "@fontsource/space-mono/latin-400.css"
import "@fontsource/space-mono/latin-ext-400.css"
import "@fontsource/space-mono/latin-700.css"
import "@fontsource/space-mono/latin-ext-700.css"
import "@fontsource/press-start-2p/latin.css"
import "@fontsource/press-start-2p/latin-ext.css"
import "@fontsource/vt323/latin.css"
import "@fontsource/vt323/latin-ext.css"
import "./globals.css"
import type { Metadata } from "next"
import type React from "react"
import Link from "next/link"
import NavMenu from "./components/NavMenu"
import PixelMark from "./components/PixelMark"
import PixelSprite from "./components/PixelSprite"
import { getAllPosts } from "@/lib/posts"
import Reveal from "./components/Reveal"
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, LINKS } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — backend, arquitetura & DevLogs`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Luís Gabriel Marchió Batista", url: LINKS.github }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
}

const MARQUEE = [
  "Backend", "Arquitetura", "Cloud", "DevLogs", "Aloy", "BrigidAI",
  "Order Pipeline", "Camada Nula", "Games", "8-Bit",
]

function Marquee() {
  const row = (
    <span className="flex items-center shrink-0" aria-hidden>
      {MARQUEE.map((w) => (
        <span key={w} className="flex items-center">
          <span className="font-display text-lg sm:text-xl px-5">{w}</span>
          <span className="w-2 h-2 bg-bone inline-block" />
        </span>
      ))}
    </span>
  )
  return (
    <div className="marquee bg-winebright text-bone border-y-2 border-ink py-2.5 -rotate-1 scale-[1.02] my-2">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  )
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <body className="grain bg-ink text-bone font-sans min-h-screen flex flex-col">
        {/* Marca html.js antes da pintura: o estado escondido do .reveal
            só existe com JS (sem JS, conteúdo visível — ver globals.css). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <header className="sticky top-0 z-50 bg-ink/95 backdrop-blur border-b-2 border-bone/25">
          {/* HUD de arcade — contadores reais, cara de fliperama */}
          <div className="border-b border-bone/15 bg-black/60">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-4 font-pixel text-[8px] uppercase">
              <span className="flex items-center gap-2 text-bone">
                <span className="text-winebright">1UP</span>
                <span className="hidden sm:inline text-bonedim">Luís</span>
                <span className="flex gap-1 text-winebright" aria-hidden>
                  <PixelSprite name="heart" className="w-3.5 h-3" />
                  <PixelSprite name="heart" className="w-3.5 h-3" />
                  <PixelSprite name="heart" className="w-3.5 h-3 opacity-30" />
                </span>
              </span>
              <span className="hidden md:flex items-center gap-2 text-bonedim">
                Score
                <span className="font-vt text-base leading-none text-phosphor tracking-widest">
                  {String(getAllPosts().length).padStart(4, "0")}
                </span>
                posts
              </span>
              <span className="flex items-center gap-2 text-bonedim">
                <PixelSprite name="coin" className="w-3 h-3.5 text-amber2" />
                <span className="blink-soft text-bone">Insert coin</span>
              </span>
            </div>
          </div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 group" aria-label="8-Bit Chronicles — início">
              <PixelMark className="w-6 h-6 sm:w-7 sm:h-7 group-hover:rotate-90 transition-transform duration-300 [transition-timing-function:steps(4,end)]" />
              <span className="font-display text-[15px] sm:text-2xl leading-none whitespace-nowrap">
                8-Bit<span className="text-winebright"> Chronicles</span>
              </span>
            </Link>
            <div className="flex items-center gap-6 sm:gap-10">
              <NavMenu />
              <span className="hidden lg:block font-mono text-[11px] uppercase tracking-[0.25em] text-bonedim">
                Mineiros — GO
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6">{children}</main>

        <footer className="mt-24">
          <Marquee />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10">
            <p className="font-pixel text-[10px] text-winebright mb-6">{"CONTINUE? 9 · 8 · 7 · …"}</p>
            <p className="font-display leading-[1.04] text-[13vw] sm:text-7xl lg:text-8xl">
              <span className="text-outline block">8-Bit</span>
              <span className="block">
                Chronicles<span className="text-winebright">.</span>
              </span>
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-3 border-t border-bone/15 pt-8">
              <p className="text-bonedim leading-relaxed max-w-sm">
                Blog de <strong className="text-bone">Luís Gabriel Marchió Batista</strong> —
                desenvolvedor full stack pleno — C#/.NET, Golang e Node.js, backend, arquitetura e cloud. Bacharel em
                Sistemas de Informação pela UNIFIMES, de Mineiros-GO.
              </p>
              <nav aria-label="Links" className="font-mono text-sm space-y-2.5">
                {[
                  ["GitHub", LINKS.github],
                  ["network-services", "https://github.com/LuisMarchio03/network-services"],
                  ["Portfólio", LINKS.portfolio],
                  ["YouTube — Camada Nula", LINKS.youtube],
                  ["LinkedIn", LINKS.linkedin],
                  ["Instagram", LINKS.instagram],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="menu-link block text-bonedim hover:text-bone hover:translate-x-1 transition-all ml-5"
                  >
                    
                    {label}
                  </a>
                ))}
              </nav>
              <p className="font-mono text-xs text-bonedim leading-relaxed sm:text-right">
                © 2026 Luís Gabriel Marchió Batista
                <br />
                Feito com Next.js — aperte start,
                <br />
                sem template genérico.
                <span className="blink text-winebright"> █</span>
              </p>
            </div>
          </div>
        </footer>
        <Reveal />
      </body>
    </html>
  )
}
