import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "devlog28-aloy-recomeco-trabalho-real",
  title: "DevLog #28 – Aloy: Recomeço guiado por trabalho real",
  category: "DevLog",
  description:
    "DevLog #28 da Aloy. O diagnóstico que ninguém quer fazer: construída por capacidade, com infraestrutura impressionante e uso diário zero. A v3 nasce do zero, sem reaproveitar código, com uma regra nova — cada fatia resolve um trabalho real, começando por substituir a Alexa.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-10-09",
  tags: ["aloy", "rust", "arquitetura", "produto", "recomeco"],
  series: "aloy",
  content: `<p>Fala, pessoal, tudo certo? Este é o devlog da virada — o segundo da série, depois do <a href="/post/devlog02-aloy-kernel-agente-local">#02</a>. E ele começa com um diagnóstico que eu demorei pra admitir.</p>
<p>Em 9 de outubro de 2026, nenhum serviço da Aloy estava instalado nem rodando na minha máquina. Nenhum. Depois de memória em grafo, sessões multi-IA, VPN, painel de celular, transferência de arquivos, proatividade com wake word — 26 devlogs de capacidade — a assistente que eu construí pra organizar minha vida <strong>não fazia parte da minha vida</strong>.</p>
<blockquote><p>Assistente que você não usa todo dia é só um projeto bonito ocupando disco.</p></blockquote>

<h2>Construída por capacidade</h2>
<p>O erro de método ficou claro relendo o histórico: as versões anteriores foram construídas <strong>por capacidade</strong>. Memória porque memória é legal. Lousa porque lousa é legal. Celular, repaginação visual, outra repaginação visual. Cada fatia respondia “o que ela poderia fazer?” em vez de “o que eu preciso que ela faça hoje?”.</p>
<p>O resultado é um padrão que eu já vi em muito projeto pessoal — e em muito produto de verdade: infraestrutura acumulando, suíte de testes verde, arquitetura bonita… e uso real zero. Suíte verde virou o critério de sucesso porque era o critério mais fácil de medir. Uso, que é o que importa, ninguém media.</p>

<h2>A regra nova</h2>
<p>A v3 nasce com a primeira decisão de arquitetura escrita antes de qualquer código, e ela é um recomeço de verdade:</p>
<ul>
<li><strong>Repositório novo, sem reaproveitar código.</strong> Atravessa só o aprendizado — as armadilhas já pagas — nunca arquivo. Código velho carrega decisão velha junto.</li>
<li><strong>Cada fatia resolve um trabalho real</strong> da rotina, escolhido por frequência vezes incômodo. Não por diversão técnica.</li>
<li><strong>Sucesso é uso, não suíte verde:</strong> uma fatia só está pronta depois de uma semana usada de verdade.</li>
<li><strong>Nada de tela, refatoração ou infraestrutura</strong> que o trabalho da fatia não peça.</li>
<li><strong>Função sem uso por duas semanas sai</strong> ou fica desligada.</li>
<li><strong>Ligada desde o primeiro commit:</strong> sobe sozinha no login. Assistente que precisa ser lembrada de abrir já perdeu.</li>
<li><strong>Cada decisão de base vira um ADR</strong> — registro de decisão de arquitetura — com o porquê escrito. Daqui pra frente, decisão sem registro não existe.</li>
</ul>
<p>Repara que quase nada aí é tecnologia. É método. A stack nova — Rust, como vou contar nos próximos devlogs — é consequência, não o ponto.</p>

<h2>Primeira fatia: substituir a Alexa</h2>
<p>Se cada fatia resolve um trabalho real, a primeira tinha que ser o trabalho mais real de todos: a Alexa, que eu usava todo dia pra luz, música e perguntas básicas. O hábito de falar com uma assistente já existia — faltava a assistente ser minha.</p>
<p>A fatia 1 roda só no PC e faz cinco coisas: luz pela rede local, direto na lâmpada, sem depender da nuvem do fabricante; Spotify pela API oficial; YouTube abrindo no navegador com controle de mídia do sistema; navegador básico — “abre o GitHub”, “pesquisa isso aí”; e perguntas respondidas pelo próprio modelo de voz. E o critério de pronto não é “funcionou no teste”: é <strong>uma semana usando a Aloy no lugar da Alexa</strong> pra luz e música.</p>
<p>O que ficou fora também foi decisão: fechar aba e clicar dentro da página exige extensão de navegador, então vira fatia própria. App do celular, idem. A ordem prevista depois — notas por voz, TV pela rede, jogo e Discord, trabalho — é revista com o uso real, item por item, sempre passando pelo mesmo filtro: qual trabalho real isso resolve?</p>

<h2>Prova curta antes do código</h2>
<p>Outra mudança de método: antes de construir, três provas curtas e independentes, cada uma respondendo uma dúvida que poderia matar o desenho. O modelo de voz em Rust entrega atraso aceitável? A barra invisível funciona no meu ambiente gráfico? Dá pra acender a lâmpada pela rede local com a biblioteca que existe? Se alguma resposta fosse não, o plano mudava antes de virar meses de código em cima de premissa errada.</p>
<p>Isso parece óbvio escrito assim. Mas o histórico do projeto mostra o contrário: eu construía a catedral e depois descobria que a fundação era areia. Prova curta é o antídoto.</p>

<h2>O que muda daqui pra frente</h2>
<p>A Aloy v3 é invisível por desenho: sem painel pra ficar olhando, com estados claros — pronta, ouvindo, pensando, falando, esperando você — mostrados numa barra discreta e num ícone permanente. Segurança em três níveis, com confirmação que o modelo nunca decide sozinho. Voz com espera local, sem mandar microfone pra nuvem o tempo todo. Cada uma dessas decisões virou ADR, e cada ADR vira um devlog aqui.</p>
<p>O ritmo agora é uma fatia por vez, com uma semana de uso entre elas. Pedido de recurso sem trabalho real por trás espera. Inclusive os meus. <strong>Press start.</strong></p>`,
}
