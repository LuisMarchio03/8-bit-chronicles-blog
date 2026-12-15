import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "devlog27-aloy-memoria-virou-grafo",
  title: "DevLog #27 – Aloy: A memória virou grafo",
  category: "DevLog",
  description:
    "DevLog #27 da Aloy. A memória de longo prazo deixou de ser lista de frases e virou grafo tipado: wikilink como aresta, vocabulário fechado, caixa de incerteza, recall por travessia e a tela Cérebro desenhando o que ela lembra. O dia mais longo do projeto — e o que ele me ensinou sobre teste verde mentindo.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-08-12",
  tags: ["aloy", "memoria", "grafo", "obsidian", "testes"],
  series: "aloy",
  content: `<p>Fala, pessoal, tudo certo? Este devlog marca a retomada da série aqui no blog — e ele começa pelo dia mais longo do projeto até então: 12 de agosto de 2026, o dia em que a memória da Aloy deixou de ser uma lista de frases e virou <strong>grafo</strong>.</p>
<p>Pra recapitular: no <a href="/post/devlog06-aloy-memoria-longo-prazo">DevLog #06</a> eu dei memória de longo prazo pra ela. Fatos guardados em notas, recuperados quando relevantes. Funcionava, mas tinha um teto óbvio: uma lista de frases não sabe <em>como as coisas se relacionam</em>. “Prefere o Neovim”, “trabalha com Go”, “estuda redes neurais” — três frases soltas, nenhuma ligação entre elas. Memória de verdade não é lista. É teia.</p>

<h2>O wikilink é o grafo</h2>
<p>A ideia central da fatia é simples e elegante: <strong>o fato carrega uma aresta</strong>. Quando a Aloy registra uma preferência, a nota guarda também o alvo dela como wikilink, no formato que quem usa Obsidian já conhece. O link não é enfeite de formatação — ele <em>é</em> a ligação no grafo.</p>
<p>Pra isso não virar bagunça, duas restrições duras:</p>
<ul>
<li><strong>Tipos fechados:</strong> toda nota tem um tipo, e o vocabulário tem só sete valores. Se não encaixa em nenhum, cai num tipo genérico de escape — mas nunca inventa um tipo novo.</li>
<li><strong>Predicados fechados:</strong> as relações também são dez, nem mais, nem menos. “Prefere”, “usa”, “contradiz” — cada aresta diz <em>como</em> duas coisas se ligam, com palavra de um conjunto conhecido.</li>
</ul>
<p>Vocabulário fechado parece limitação, mas é o contrário: é o que torna a memória consultável. Texto livre qualquer um guarda; estrutura é o que permite perguntar “o que eu sei sobre X e o que está ligado a X?” e receber resposta de verdade.</p>

<h2>Aprender virou avaliar</h2>
<p>A segunda mudança é de comportamento, e talvez a mais importante: <strong>a Aloy não escreve mais direto na memória</strong>.</p>
<p>O que ela não tem certeza vai pra uma <strong>caixa de pendentes</strong>, e eu aprovo ou recuso. Aprender deixou de ser “salvar” e virou <em>avaliar</em> — ela decide o que propor, quem confirma sou eu. E o caso mais delicado ganhou regra própria: se um fato novo <strong>contradiz</strong> um antigo, ela não reescreve sozinha. Vai pra caixa também.</p>
<blockquote><p>Apagar uma crença minha sem perguntar é pior que guardar duas.</p></blockquote>
<p>Isso vale pra qualquer agente com memória, aliás. Memória que se edita sozinha em silêncio não é memória — é rumor com banco de dados.</p>

<h2>Recall por travessia e a tela Cérebro</h2>
<p>Com o grafo de pé, recuperar memória mudou de natureza. Antes era casamento de título: achou a nota com o nome certo, devolveu. Agora é <strong>travessia de um salto</strong>: a partir do assunto, ela traz também os vizinhos ligados a ele, dentro de um orçamento de contexto. É assim que “o que eu uso pra programar?” pode trazer o editor, a linguagem e o projeto que liga os dois — sem eu ter escrito essa frase em lugar nenhum.</p>
<p>E o grafo ganhou tela: a <strong>tela Cérebro</strong>. Nó dimensionado pela quantidade de fatos, link pendente desenhado como anel tracejado, aresta dirigida rotulada pelo predicado, e um inspetor do lado pra ler, editar, criar e apagar notas. O detalhe que eu mais gosto: a tela é uma projeção do <em>mesmo objeto</em> que o recall percorre. Nada de montar o grafo de novo no navegador e criar uma segunda fonte da verdade divergindo em silêncio do que ela lembra. Este projeto já pagou caro por “duas fontes pra mesma lista”.</p>
<p>Também teve orçamento de verdade pra respeitar: o teto de ferramentas do provedor que eu usava fechou o dia em 2.395 de 2.400 tokens. Cinco de folga. Documentar um campo novo custou 22 tokens e foi o que sobrou. Engenharia de agente também é contabilidade.</p>

<h2>Os defeitos estavam no plano, não no código</h2>
<p>Agora a parte que ninguém posta: esse dia foi um festival de defeitos — e a maioria estava <strong>nos planos que eu escrevi</strong>, não na execução.</p>
<ul>
<li>Uma função de normalização que nunca devolve string vazia mordeu <strong>quatro vezes por portas diferentes</strong>: um portão de busca decorativo, uma proteção morta, um teste que passava por coincidência e arestas órfãs sumindo do desenho em silêncio. Num vault de teste, 3 de 4 ligações desapareciam da tela enquanto o recall enxergava todas.</li>
<li>A mesma função servindo duas perguntas diferentes apareceu três vezes. Nos três casos, a saída foi <strong>separar os donos</strong>, não afinar a função.</li>
<li><strong>Dezesseis testes verdes pelo motivo errado</strong>, quase todos meus. Suíte verde não é prova de nada se o teste não testa o que você acha que testa.</li>
</ul>
<p>E depois de todas as revisões, o uso real ainda expôs três defeitos que nenhum teste alcançaria: clicar num nó não abria a nota, o gráfico tinha altura zero e nunca desenhava, e apagar uma nota durante a edição travava toda a navegação com um aviso que mentia. A lição que ficou: <strong>medir a tela de verdade</strong> — altura de elemento, clique de verdade, log do kernel — virou parte do processo. Tem camada de defeito que só existe no mundo real.</p>

<h2>Fechamento do dia</h2>
<p>Saldo: 2.714 testes passando, migração aplicada no meu vault real com o resto dos arquivos byte a byte idêntico, item real da caixa aprovado criando nota tipada, recall trazendo vizinho a partir da memória de verdade e a tela medida no navegador com 20 nós, 21 arestas e zero órfãs.</p>
<p>A memória da Aloy virou teia. O que eu ainda não sabia, naquele dia, é que o problema do projeto não era memória — era uso. Mas isso é o próximo devlog. <strong>Press start.</strong></p>`,
}
