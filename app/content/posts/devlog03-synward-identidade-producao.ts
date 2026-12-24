import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "devlog03-synward-identidade-producao",
  title: "DevLog #03 – Synward: rejeitei o design duas vezes e deixei pronto pra produção",
  category: "DevLog",
  description:
    "DevLog #03 do Synward. A funcionalidade estava pronta, mas a cara não: rejeitei a primeira UI por genérica e a segunda por ser cópia do meu portfólio. Produto precisa de identidade própria — e depois dela, Docker, Postgres e uma landing honesta para validar demanda.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-12-23",
  tags: ["synward", "devlog", "design", "docker", "produto", "deploy"],
  coverImage: "/images/agent-workspace-login.png",
  series: "synward",
  content: `<p>Fala, pessoal, tudo certo? Nos devlogs <a href="/post/devlog01-synward-zero-mock">#01</a> e <a href="/post/devlog02-synward-assinaturas">#02</a> eu contei como o Synward nasceu em um dia, ganhou a regra do zero mock e aprendeu a funcionar com assinaturas do jeito certo. Faltava uma coisa: <strong>a cara</strong>. E essa parte eu rejeitei duas vezes.</p>

<h2>Rejeição 1: cara de app genérico de IA</h2>
<p>A primeira interface era a que todo mundo já viu: cards arredondados flutuando, pill pra todo status, glow, degradê, ícone bonitinho em cada canto. Funcional, limpa — e completamente intercambiável com qualquer template de "app de IA" gerado por aí.</p>
<p>Minha avaliação foi direta: <strong>tira esses arredondados, isso é cara de app genérico de IA</strong>. Se o produto quer ser levado a sério por devs e equipes, ele não pode parecer o milésimo clone da mesma landing.</p>

<h2>Rejeição 2: cópia do meu portfólio</h2>
<p>A segunda versão foi pro extremo oposto: pegou a minha identidade pessoal — a do portfólio e deste blog, preto quente, osso, vinho, tipografia editorial em caixa alta, índices numerados — e vestiu o produto com ela. Ficou bonita do meu jeito. E errada do mesmo jeito.</p>
<p>Minha avaliação, de novo sem filtro: <strong>fonte nada profissional, você está pegando muito do meu portfólio e blog. Esse app tem que ter outra identidade visual.</strong></p>
<blockquote><p>Produto não é peça da marca pessoal. Quem compra uma ferramenta quer uma ferramenta — não um pôster do autor.</p></blockquote>
<p>Essa foi a lição mais valiosa do dia. A identidade Dark Alternative funciona no meu blog e no meu portfólio porque ali <em>eu</em> sou o produto. Num software que outra equipe vai abrir todo dia, a identidade precisa servir ao trabalho: densidade, legibilidade, estado claro, zero teatralidade.</p>

<h2>O processo certo: conceitos antes de reconstruir</h2>
<p>Em vez de uma terceira tentativa no escuro, o processo mudou: <strong>três conceitos visuais distintos</strong>, na mesma tela densa do dashboard, pra comparar justo. Um claro profissional estilo B2B, um grafite técnico escuro e um terceiro com estrutura e acento diferentes. Nada de vinho, nada de editorial, nada de template genérico.</p>
<p>Escolhi o <strong>Grafite técnico</strong>: fundo zinc frio, painéis em degraus de cinza, um único acento teal contido, <strong>Inter</strong> densa na interface e mono só em dado técnico — ID, custo, código. Status por ponto, cor e texto, sem pill. Cantos pequenos e consistentes. Aí sim, aplicado em todas as telas: login, dashboard, agentes, skills, conectores, playground, execuções, aprovações, equipe e configurações.</p>
<p>Repare no padrão das três rejeições e aceitações: eu não aprovei nada que não tivesse visto renderizado, em screenshot, tela por tela. <strong>Ver antes de aprovar</strong> virou regra do processo — igual ao zero mock virou regra do produto.</p>

<h2>Pronto pra produção (sem fingir que já está no ar)</h2>
<p>Com a identidade fechada, veio a parte que separa projeto de portfólio de produto: <strong>preparação pra produção</strong>.</p>
<ul>
<li><strong>Docker completo</strong>: API, web e Postgres em compose, com healthcheck real — o endpoint de saúde pinga o banco de verdade, não devolve um "ok" decorativo.</li>
<li><strong>Postgres em produção</strong> com migration, mantendo SQLite no desenvolvimento local e uma checagem que impede os dois schemas de divergirem em silêncio.</li>
<li><strong>Recusa de subir sem segredo válido</strong>, logs estruturados, desligamento gracioso e guia de deploy no README — incluindo os limites honestos das assinaturas que contei no devlog anterior.</li>
<li><strong>Landing de validação</strong> na mesma identidade, com screenshots reais do app e FAQ honesto. Sem depoimento inventado, sem número de usuários que não existe, sem preço que eu ainda não defini. A lista de espera serve pra medir demanda antes de abrir — não pra fingir que ela já existe.</li>
<li><strong>README de produto</strong>, com badges, diagrama de arquitetura e tabela das fontes de inferência. Só badge do que é verdade: nada de licença que não escolhi nem CI que não existe.</li>
</ul>

<h2>Onde o projeto está — sem maquiagem</h2>
<p>Estado atual, do jeito que eu cobro de qualquer tela do app: <strong>verdadeiro</strong>.</p>
<ul>
<li><strong>28 testes passando</strong>, build limpo, app completo rodando local.</li>
<li>Repositório <strong>privado por enquanto</strong> — abrir é decisão minha, ainda não tomada.</li>
<li><strong>Deploy pendente</strong>: a estrutura está pronta e validada contra Postgres real, mas o primeiro <code>docker compose up</code> num servidor meu ainda não aconteceu.</li>
<li><strong>Nome final escolhido no dia seguinte</strong>: o app nasceu com nome de trabalho e virou <strong>Synward</strong> — <em>syn</em> (síncrono, junto) + <em>ward</em> (guarda, vigia): o workspace dos seus agentes, com aprovação e auditoria.</li>
<li>E o mais importante: <strong>nenhum fluxo foi testado contra a minha conta real ainda</strong> — nem a assinatura do ChatGPT, nem o Claude Code logado. A implementação segue a documentação oficial e os testes, mas a prova final é conectar e executar de verdade.</li>
</ul>
<p>Um dia de trabalho rendeu um produto inteiro no papel e no código. O que ele ainda não tem é <strong>uso real</strong> — e, como aprendi com a Aloy, é o uso que separa capacidade de produto. Os próximos passos são exatamente esses: conectar minhas contas, deployar, validar com gente de verdade e só então decidir preço e abertura do repositório.</p>
<p>Quando isso acontecer, tem devlog novo. <strong>Press start.</strong></p>`,
}
