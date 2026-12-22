# 8-Bit Chronicles

Blog técnico e pessoal de **Luís Gabriel Marchió Batista** — desenvolvedor full stack
pleno (backend, arquitetura e cloud), bacharel em Sistemas de Informação pela UNIFIMES,
de Mineiros-GO.

🔗 **No ar:** https://8-bit-chronicles-blog.vercel.app

Identidade visual *dark alternative* (preto, osso e vinho; Anton, Archivo e Space Mono)
com a alma 8-bit como acento pixel.

## Conteúdo

- **DevLogs** — diário de bordo de projetos reais: **Aloy** (assistente pessoal local),
  **BrigidAI** (plataforma de análise DICOM com ML, nascida do TCC) e
  **Order Pipeline** (observabilidade e resiliência em arquitetura event-driven).
- **Tech** — arquitetura de software, microsserviços, cloud e os fundamentos da web
  (incl. os artigos do canal [Camada Nula](https://www.youtube.com/@CamadaNula-d6x)).
- **Games** — reviews sem spoiler.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 3** + componentes shadcn/Radix
- Posts como módulos TypeScript em `app/content/posts/*.ts` (HTML no campo `content`),
  agregados em `app/content/posts/index.ts` — sem CMS e sem Markdown
- Fontes via **Fontsource** (Anton, Archivo, Space Mono, Press Start 2P)
- Syntax highlighting com **highlight.js**
- SEO: metadata/OG/Twitter por post, JSON-LD, `app/sitemap.ts` e `app/robots.ts`
  (gerados pelo Next — sem `next-sitemap`)
- Deploy na **Vercel**

## Como rodar

```bash
git clone https://github.com/LuisMarchio03/8-bit-chronicles-blog.git
cd 8-bit-chronicles-blog
npm install
npm run dev     # desenvolvimento
npm run build   # build de produção
npm run start   # servir o build
```

## Como publicar um post

1. Crie `app/content/posts/meu-post.ts` exportando `post: Post`
   (veja qualquer arquivo existente como modelo; `content` é HTML).
2. Importe e adicione ao array em `app/content/posts/index.ts`.
3. Para acompanhar um vídeo do YouTube, preencha `youtubeId` com o ID do vídeo
   (`""` mostra o placeholder "vídeo em breve"; omitir o campo esconde o bloco).
4. Capas reais vão em `public/images/` e são referenciadas como `/images/arquivo.png`
   em `coverImage` (também viram a imagem de compartilhamento/OG).

## Licença

Apache 2.0 — Luís Gabriel Marchió Batista. Conteúdo livre para fins educacionais e
inspiracionais; uso comercial sem autorização prévia, não.

