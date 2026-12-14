"use client"

import { useState } from "react"
import { Twitter, Linkedin, MessageCircle, Link2, Check } from "lucide-react"

export default function SocialShare({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  const links = [
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, Icon: Twitter },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, Icon: Linkedin },
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, Icon: MessageCircle },
  ]
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard indisponível */
    }
  }
  const btn =
    "flex items-center gap-2 border-2 border-bone/25 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] hover:bg-winebright hover:border-winebright transition-colors"
  return (
    <div className="mt-14">
      <p className="font-pixel text-[10px] text-winebright mb-4">{"// COMPARTILHAR"}</p>
      <div className="flex flex-wrap gap-3">
        {links.map(({ label, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={btn}>
            <Icon className="w-4 h-4" /> {label}
          </a>
        ))}
        <button type="button" onClick={copy} className={btn} aria-live="polite">
          {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
          {copied ? "Copiado" : "Copiar link"}
        </button>
      </div>
    </div>
  )
}
