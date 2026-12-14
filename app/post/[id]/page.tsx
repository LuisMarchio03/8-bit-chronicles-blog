import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"
import { getPostById, getAdjacentPosts, getAllPosts, formatDate } from "@/lib/posts"
import { SITE_URL, SITE_NAME, LINKS } from "@/lib/site"
import { buildToc, readingTime } from "@/lib/post-utils"
import PostBody from "@/app/components/PostBody"
import TableOfContents from "@/app/components/TableOfContents"
import PostNav from "@/app/components/PostNav"
import SocialShare from "@/app/components/SocialShare"
import VideoEmbed from "@/app/components/VideoEmbed"
import PixelSprite from "@/app/components/PixelSprite"

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ id: p.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const post = getPostById(id)
  if (!post) return { title: "Post não encontrado" }

  const url = `${SITE_URL}/post/${post.id}`
  const images = post.coverImage?.startsWith("/")
    ? [{ url: `${SITE_URL}${post.coverImage}`, alt: post.title }]
    : undefined
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      title: post.title,
      description: post.description,
      url,
      siteName: SITE_NAME,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: images?.map((i) => i.url),
    },
  }
}

export default async function Post({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = getPostById(id)
  if (!post) notFound()

  const { html, toc } = buildToc(post.content)
  const minutes = readingTime(post.content)
  const { prev, next } = getAdjacentPosts(post.id)
  const url = `${SITE_URL}/post/${post.id}`
  const categorySlug = post.category.toLowerCase()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: "pt-BR",
    author: { "@type": "Person", name: post.author, url: LINKS.github },
    publisher: { "@type": "Person", name: post.author },
    mainEntityOfPage: url,
    keywords: post.tags.join(", "),
    ...(post.coverImage?.startsWith("/")
      ? { image: `${SITE_URL}${post.coverImage}` }
      : {}),
  }

  return (
    <article className="pt-10 sm:pt-14 max-w-4xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        href={`/category/${categorySlug}`}
        className="menu-link inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-bonedim hover:text-bone ml-4"
      >
        <ArrowLeft className="w-4 h-4" /> {post.category}
      </Link>

      <header className="mt-8">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-bonedim">
          <span className="font-pixel text-[8px] text-bone bg-wine px-2 py-1.5">{post.category}</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="font-vt text-base normal-case tracking-normal text-phosphor">{minutes} min de leitura</span>
        </p>
        <h1 className="font-display leading-[1.04] mt-7 text-4xl sm:text-6xl lg:text-7xl">
          {post.title}
        </h1>
        <p className="mt-7 text-lg sm:text-xl leading-relaxed text-bonedim border-l-4 border-winebright pl-5">
          {post.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-bone/15 py-4">
          <p className="font-mono text-sm text-bonedim">
            por <span className="text-bone">{post.author}</span>
          </p>
          {post.tags.length > 0 && (
            <p className="flex flex-wrap gap-x-3 font-mono text-xs text-bone/50">
              {post.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </p>
          )}
        </div>
      </header>

      {post.coverImage?.startsWith("/") && (
        <figure className="crt crt-soft rpg-window-thin relative mt-10 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImage}
            alt={`Capa de ${post.title}`}
            className="w-full h-auto grayscale-[0.2] contrast-105"
          />
          <span className="sticker absolute -bottom-3 right-5 text-[10px]">{post.category}</span>
        </figure>
      )}

      {post.youtubeId !== undefined && (
        <VideoEmbed youtubeId={post.youtubeId} title={post.title} />
      )}

      <TableOfContents toc={toc} />

      <PostBody html={html} />

      <div className="rpg-window mt-16 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
        <div>
          <p className="font-pixel text-[9px] text-winebright mb-3 flex items-center gap-3">
            {"// CONTINUE?"}
            <span className="flex gap-1" aria-hidden>
              <PixelSprite name="heart" className="w-4 h-3.5" />
              <PixelSprite name="heart" className="w-4 h-3.5 opacity-30" />
              <PixelSprite name="heart" className="w-4 h-3.5 opacity-30" />
            </span>
          </p>
          <p className="font-display text-2xl sm:text-3xl leading-tight">
            Curtiu? Tem mais no índice.
          </p>
          <p className="text-bonedim mt-2">
            DevLogs, arquitetura e o canal Camada Nula — sem spam, só quando tem o que mostrar.
          </p>
        </div>
        <div className="flex sm:flex-col gap-3 shrink-0">
          <Link
            href="/"
            className="arcade-btn justify-center bg-bone text-ink hover:bg-winebright hover:text-bone"
          >
            Ver o índice
          </Link>
          <a
            href={LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="arcade-btn justify-center bg-ink text-bone hover:bg-wine"
          >
            Camada Nula
          </a>
        </div>
      </div>

      <SocialShare url={url} title={post.title} />
      <PostNav prev={prev} next={next} />
    </article>
  )
}
