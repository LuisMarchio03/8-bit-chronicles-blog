import { Play } from "lucide-react"
import { LINKS } from "@/lib/site"

/**
 * Embed do YouTube.
 * TODO(Luís): quando o vídeo for publicado, cole o ID em `youtubeId`
 * no arquivo do post (ex.: youtubeId: "dQw4w9WgXcQ") — o embed aparece sozinho.
 * Enquanto estiver vazio, mostra o placeholder "vídeo em breve".
 */
export default function VideoEmbed({ youtubeId, title }: { youtubeId?: string; title: string }) {
  if (youtubeId) {
    return (
      <div className="rpg-window-thin relative aspect-video bg-black my-10 overflow-hidden">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }
  return (
    <div className="crt rpg-window relative aspect-video my-10 flex flex-col items-center justify-center gap-4 px-6 text-center overflow-hidden">
      <span className="pixel-field absolute inset-0" aria-hidden>
        <i style={{ left: "8%", top: "70%" }} />
        <i style={{ left: "88%", top: "22%", animationDelay: "-3s" }} />
        <i style={{ left: "72%", top: "80%", animationDelay: "-6s" }} />
        <i style={{ left: "18%", top: "18%", animationDelay: "-2s" }} />
      </span>
      <span className="relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-winebright pixel-corners">
        <Play className="w-8 h-8 fill-bone text-bone translate-x-0.5" aria-hidden />
      </span>
      <p className="relative font-display text-2xl sm:text-4xl leading-none">
        Vídeo em breve
      </p>
      <p className="relative font-mono text-xs sm:text-sm text-bonedim max-w-md leading-relaxed">
        Este artigo acompanha o episódio de estreia do canal{" "}
        <a href={LINKS.youtube} target="_blank" rel="noopener noreferrer" className="text-bone underline decoration-winebright underline-offset-4 hover:bg-wine">
          Camada Nula
        </a>{" "}
        no YouTube. Assim que ele for publicado, o vídeo entra aqui.
      </p>
    </div>
  )
}
