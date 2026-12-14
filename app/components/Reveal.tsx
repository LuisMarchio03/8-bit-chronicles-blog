"use client"

import { useEffect } from "react"

/** Observa todos os .reveal da página e adiciona .is-in ao entrar na tela. */
export default function Reveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.is-in)")
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in")
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.01, rootMargin: "0px 0px -40px 0px" },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}
