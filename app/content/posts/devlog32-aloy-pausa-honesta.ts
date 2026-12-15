import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "devlog32-aloy-pausa-honesta",
  title: "DevLog #32 – Aloy: Uma pausa honesta",
  category: "DevLog",
  description:
    "DevLog #32 da Aloy. Depois da memória em grafo, do recomeço em Rust, da voz invisível e dos apps por catálogo, o projeto entra em pausa com a main vazia de propósito e as versões preservadas. O que essa fase me ensinou — e por que pausar também é decisão de engenharia.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-12-14",
  tags: ["aloy", "devlog", "aprendizado", "produto", "pausa"],
  series: "aloy",
  content: `<p>Fala, pessoal, tudo certo? Este é o devlog que fecha a temporada — e ele não anuncia lançamento nenhum. A Aloy está em <strong>pausa</strong>. E eu quero registrar isso com a mesma honestidade com que registrei cada vitória, porque pausa também é decisão de engenharia.</p>
<p>Recapitulando a temporada: a <a href="/post/devlog27-aloy-memoria-virou-grafo">memória virou grafo</a> em agosto; em outubro veio o diagnóstico e o <a href="/post/devlog28-aloy-recomeco-trabalho-real">recomeço guiado por trabalho real</a>; a v3 nasceu em Rust, invisível, com <a href="/post/devlog29-aloy-voz-invisivel-espera-local">espera local e plano B de voz</a>, <a href="/post/devlog30-aloy-um-cerebro-varios-aparelhos">um cérebro em vários aparelhos</a> e <a href="/post/devlog31-aloy-apps-controladas-por-catalogo">apps controladas por catálogo</a>. Dezessete decisões de arquitetura registradas, cada uma com o porquê.</p>

<h2>Como a pausa ficou registrada</h2>
<p>No repositório atual, a branch principal está <strong>vazia de propósito</strong>. Não é abandono nem bagunça: é um recado. Quando a Aloy voltar, ela será repensada do zero — e a main vazia impede qualquer um, inclusive eu, de fingir que existe uma versão “atual” esperando só um empurrãozinho.</p>
<p>Cada versão anterior continua preservada, uma por branch: a interface desktop original, o cérebro local em Python, a v2 com sessões e grafo de memória, a v3 em Rust com voz invisível. Nada foi apagado. Pausar não é deletar — é arquivar com etiqueta.</p>
<blockquote><p>Projeto pausado com registro vale mais que projeto “em andamento” que ninguém toca há meses.</p></blockquote>

<h2>O que essa fase me ensinou</h2>
<ul>
<li><strong>Capacidade não é produto.</strong> Memória, lousa, celular, painel — construir o que é possível não é construir o que é usado. A pergunta certa sempre foi “qual trabalho real isso resolve hoje?”.</li>
<li><strong>Sucesso é uso.</strong> Suíte verde mede o que é fácil medir. Uma semana de uso de verdade mede o que importa — e foi esse critério que expôs o problema que 26 devlogs de capacidade esconderam.</li>
<li><strong>Vocabulário fechado liberta.</strong> Sete tipos de nota, dez predicados, três níveis de segurança, um contrato de catálogo. Toda vez que eu fechei o vocabulário, o sistema ficou mais capaz — não menos.</li>
<li><strong>Confirmação é arquitetura.</strong> Prompt não é cerca. Nível de risco no código, confirmação que o modelo nunca decide, ferramenta perigosa que simplesmente não existe. Isso vale pra qualquer agente, não só pra Aloy.</li>
<li><strong>Teste verde pode mentir.</strong> Dezesseis testes passando pelo motivo errado num único dia. Medir a tela de verdade e provar privacidade contando conexão viraram parte do processo.</li>
<li><strong>Decisão registrada é decisão que sobrevive.</strong> Os ADRs da v3 são, hoje, a parte mais valiosa do repositório. Código envelhece; o porquê, não.</li>
</ul>

<h2>E agora?</h2>
<p>Hoje, no meu dia a dia, quem trabalha comigo é o Riff, meu agente no Muse — contei essa história no post <a href="/post/conhecam-o-riff-como-uso-o-muse-no-dia-a-dia">Conheçam o Riff</a>. Ele é a ferramenta pronta: memória, computador, navegador, agenda, subagentes. Uso pra trabalhar, estudar, organizar e produzir.</p>
<p>A Aloy ocupa outro lugar, e sempre ocupou: ela é o meu <strong>laboratório</strong>. É onde eu aprendo como um agente funciona por dentro — construindo memória, voz, segurança e ferramentas com as próprias mãos, errando no meu ritmo. Uma coisa não substitui a outra. Ferramenta pronta me dá velocidade; laboratório me dá entendimento. Eu quero os dois.</p>
<p>Quando a Aloy voltar — e a ideia continua viva — ela volta do zero, guiada por trabalho real, com tudo que essa temporada ensinou. A main vazia está lá esperando, sem pressa e sem culpa.</p>
<p>Até lá, a série entra em pausa junto com ela. Obrigado a quem acompanhou os 32 devlogs. <strong>Press start.</strong></p>`,
}
