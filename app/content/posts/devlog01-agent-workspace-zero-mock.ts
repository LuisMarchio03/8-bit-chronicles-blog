import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "devlog01-agent-workspace-zero-mock",
  title: "DevLog #01 – Agent Workspace: um app inteiro em um dia, e a regra do zero mock",
  category: "DevLog",
  description:
    "DevLog #01 do Agent Workspace. Eu queria um app completo no estilo Skills + MCP para comercializar e para portfólio. Em um único dia ele saiu da ideia ao MVP real — e no meio do caminho eu bati o martelo numa regra que mudou o produto inteiro: nenhum dado fake, nenhum mockup disfarçado de funcionalidade.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-12-23",
  tags: ["agent-workspace", "devlog", "mcp", "agentes-de-ia", "produto"],
  coverImage: "/images/agent-workspace-dashboard.png",
  series: "agent-workspace", // requer adicionar o slug em lib/posts.ts e lib/series.ts
  content: `<p>Fala, pessoal, tudo certo? Hoje começa uma série nova aqui no blog — e ela começa de um jeito meio absurdo: <strong>o app inteiro nasceu em um dia só</strong>. Ideia, protótipo, MVP real, refactor de arquitetura, identidade visual e preparação pra produção, tudo em 23 de dezembro de 2026. Este devlog é a primeira parte dessa história, e ele termina com a decisão mais importante do dia.</p>
<p>O ponto de partida foi simples: eu queria desenvolver um <strong>app completo no estilo Skills + MCP</strong>, com telas de verdade, tanto para comercializar quanto para portfólio. Não um chat com IA genérico — isso não vende e não prova nada. Eu queria um produto que resolvesse um problema que eu mesmo tenho todo dia.</p>

<h2>O problema: agente sem governo</h2>
<p>Quem trabalha com agentes hoje vive uma bagunça conhecida. As <strong>skills</strong> moram em pastas espalhadas pelo disco. Os <strong>servidores MCP</strong> vivem em arquivos JSON editados na mão. As <strong>chaves de API</strong> ficam em <code>.env</code> que ninguém sabe de quem é. E quando o agente executa alguma coisa, ninguém sabe quanto custou, qual ferramenta ele chamou, nem quem autorizou aquela ação sensível.</p>
<p>Eu tinha três direções na mesa: um SaaS para oficinas de moto com agente embutido, um sistema operacional para criadores de conteúdo, ou um <strong>workspace de agentes para devs e equipes pequenas</strong>. Escolhi a terceira. É o problema que eu vivo, é o público que eu conheço e é onde a minha competência real joga a favor.</p>
<p>A proposta ficou assim: <strong>suas skills e servidores MCP, organizados, testados e auditáveis — sem JSON solto</strong>. Skills versionadas com histórico e rollback, conectores MCP com permissão por ferramenta, execuções com log e custo real, e aprovação humana antes de qualquer ação sensível. Modelo de negócio inicial: <strong>BYOK</strong> — o usuário traz a própria chave e paga o provedor direto, sem eu revender token.</p>

<h2>Protótipo primeiro, MVP depois</h2>
<p>Antes de codar o produto, montei um <strong>protótipo clicável das 9 telas</strong>: dashboard, agentes, skills, conectores MCP, playground, execuções, aprovações, equipe e configurações. Olhei, naveguei, gostei. Aí veio a pergunta óbvia: <em>isso dá pra tornar real?</em></p>
<p>Dá. E foi construído no mesmo dia: <strong>React + Vite</strong> no front, <strong>NestJS</strong> na API, <strong>Prisma</strong> no banco, autenticação com workspace isolado por tenant, cliente MCP via HTTP com descoberta de ferramentas, playground com streaming, fluxo de aprovação que pausa a execução antes da ferramenta sensível e histórico de runs com tokens e custo. O Riff, meu agente no Muse, executou a construção comigo — eu definindo direção, escopo e critério, ele codando e verificando. Quem acompanha o blog já conhece essa dinâmica do post <a href="/post/conhecam-o-riff-como-uso-o-muse-no-dia-a-dia">Conheçam o Riff</a>.</p>
<p>Funcionava. Mas tinha um problema — e o problema era meu, não do código.</p>

<h2>A regra: SEM NENHUM MOCKUP ou DADO FAKE</h2>
<p>O MVP nasceu com os atalhos clássicos de MVP: um <strong>modo mock</strong> que simulava o modelo quando não havia chave, um <strong>seed de demonstração</strong> com usuário e agentes fictícios, um <strong>servidor MCP fake</strong> para testar e uma tela de billing com <strong>planos e preços inventados</strong>. Tudo sinalizado, tudo "temporário".</p>
<p>Eu olhei pra aquilo e bati o martelo, com essas palavras: <strong>quero esse app funcionando de verdade, sem nenhum mockup ou dado fake</strong>.</p>
<blockquote><p>Mock sinalizado continua sendo mentira na tela. Se o app mostra um número, esse número tem que ter vindo de algum lugar real.</p></blockquote>
<p>O refactor que veio depois removeu tudo:</p>
<ul>
<li><strong>Modo mock deletado.</strong> Sem uma fonte de inferência real conectada, criar agente e executar são <strong>recusados</strong> com erro claro. Nada é simulado.</li>
<li><strong>Seed demo deletado.</strong> Banco novo nasce <strong>vazio</strong>. Toda tela tem estado vazio de verdade, com chamada pra ação — não um dashboard maquiado com números de mentira.</li>
<li><strong>MCP fake deletado.</strong> Conector só contra servidor real que o usuário cadastrar.</li>
<li><strong>Planos fictícios deletados.</strong> A tela de billing virou <strong>Configurações</strong>: chaves, custo real acumulado do mês e teto de gasto. Preço que eu não defini não aparece na tela.</li>
<li><strong>Chave BYOK validada ao vivo.</strong> Ao salvar, a API bate no provedor de verdade. Chave inválida volta com o <strong>401 real</strong> da OpenAI ou da Anthropic — e nada é salvo. Chave válida é guardada criptografada e nunca volta pra tela, só a máscara.</li>
<li><strong>Modelo vem da conta real.</strong> Nada de lista inventada de modelos: o seletor mostra os modelos que a conta do usuário realmente tem acesso. Modelo que não existe na conta é recusado.</li>
<li><strong>Custo sem invenção.</strong> Tokens vêm do <code>usage</code> real da resposta. Se o preço do modelo é desconhecido, o custo fica <code>null</code> e a tela mostra isso — em vez de chutar um número bonito.</li>
</ul>
<p>Até o convite de equipe, que seria fácil deixar pra depois, virou fluxo real: link com token, validade, aceite criando a associação ao workspace e papéis com permissão de verdade.</p>

<h2>O que essa regra me ensinou</h2>
<p>Mock é confortável porque faz a tela parecer pronta antes de o produto estar pronto. O problema é que ele <strong>esconde exatamente as decisões difíceis</strong>: o que acontece sem chave? E com chave inválida? E quando o provedor devolve 429? E quando o custo é desconhecido? Com mock, nenhuma dessas perguntas precisa de resposta. Sem mock, todas precisam — e as respostas viraram o produto.</p>
<p>No fim do refactor: grep limpo de <code>mock|demo|fake</code> fora dos testes, suíte passando e um app que, aberto pela primeira vez, mostra a verdade — um workspace vazio esperando você conectar alguma coisa real.</p>
<p>No próximo devlog: eu pedi pra funcionar também com <strong>assinaturas</strong> — ChatGPT e Claude — e descobri que essa frase simples esconde dois contratos bem diferentes. <strong>Press start.</strong></p>`,
}
