"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

/**
 * Revela os elementos .reveal ao entrarem na tela (adiciona .is-in).
 *
 * Correção do bug de produção (14/12/2026): este componente vive no layout,
 * que NÃO remonta na navegação client-side do App Router. Com useEffect []
 * ele só observava os .reveal da primeira página; ao clicar no menu para uma
 * categoria, as novas seções nunca eram observadas e os cards ficavam com
 * opacity 0 para sempre. Agora:
 * - re-executa a cada mudança de rota (usePathname);
 * - MutationObserver observa .reveal adicionados depois (qualquer origem);
 * - threshold 0 + rootMargin generoso: seção alta dispara ao encostar na tela;
 * - sem IntersectionObserver ou com prefers-reduced-motion: tudo visível;
 * - varredura de segurança: o que já está na tela nunca fica invisível;
 * - o estado escondido só existe com html.js (ver globals.css): sem JS,
 *   o conteúdo aparece normalmente.
 */
export default function Reveal() {
  const pathname = usePathname()

  useEffect(() => {
    const reveal = (el: Element) => el.classList.add("is-in")
    const pending = () => document.querySelectorAll(".reveal:not(.is-in)")

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced || !("IntersectionObserver" in window)) {
      pending().forEach(reveal)
      const mo = new MutationObserver(() => pending().forEach(reveal))
      mo.observe(document.body, { childList: true, subtree: true })
      return () => mo.disconnect()
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            reveal(e.target)
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" },
    )

    const observe = (root: ParentNode) => {
      root.querySelectorAll(".reveal:not(.is-in)").forEach((el) => io.observe(el))
    }
    observe(document)

    // Navegação client-side troca o conteúdo sem remontar o layout:
    // observa nós novos para nunca deixar um .reveal órfão.
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.classList.contains("reveal") && !node.classList.contains("is-in")) {
              io.observe(node)
            }
            observe(node)
          }
        })
      })
    })
    mo.observe(document.body, { childList: true, subtree: true })

    // Segurança: se algo já está (parcialmente) na tela e por qualquer motivo
    // o observer não disparou, revela na marra. Conteúdo nunca fica invisível.
    const sweep = () => {
      pending().forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top < window.innerHeight && r.bottom > 0) {
          reveal(el)
          io.unobserve(el)
        }
      })
    }
    const timers = [300, 1000, 2500].map((ms) => window.setTimeout(sweep, ms))

    return () => {
      io.disconnect()
      mo.disconnect()
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [pathname])

  return null
}
