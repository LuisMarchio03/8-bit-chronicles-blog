import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "conhecam-o-riff-como-uso-o-muse-no-dia-a-dia",
  title: "Conheçam o Riff: como uso o Muse no meu dia a dia",
  category: "Tech",
  description:
    "O Riff é o agente pessoal que uso todos os dias para código, estudos, conteúdo e organização. Neste post mostro as formas de trabalhar com ele, soluções reais que montei, a parte técnica por baixo e os limites que aprendi a respeitar.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-12-14",
  tags: ["muse", "agentes-de-ia", "produtividade", "bastidores", "ferramentas"],
  coverImage: "/images/conhecam-o-riff-capa.svg",
  content: `<p>Fala, pessoal, tudo certo? Hoje eu quero apresentar uma ferramenta que entrou de vez no meu setup diário — do mesmo jeito que um dev apresenta o editor, o terminal e as extensões que usa pra trabalhar.</p>
<p>O nome dele é <strong>Riff</strong>. É o meu agente pessoal no <strong>Muse</strong>, da Meta. Sim, ele tem nome, avatar de morcego de óculos aviador e personalidade própria. E não, isso não é o assunto do post — o assunto é o que acontece quando uma IA deixa de ser só uma janela de chat e passa a executar trabalho de verdade, todos os dias, com método e com limite.</p>
<p>Pra você ter uma ideia: enquanto eu escrevo este texto, o Riff está reorganizando meu LinkedIn pelo navegador. Foto, banner, headline, projetos, certificações — tudo seguindo um plano que a gente montou junto. Mas com uma regra dura, que eu deixei bem clara antes de ele encostar em qualquer coisa:</p>
<blockquote><p>“Você não pode publicar nada. Apenas arruma o meu perfil, sem publicar nada.”</p></blockquote>
<p>Essa frase resume bem a relação. Eu defino o resultado, as regras e o limite. Ele executa, verifica e me mostra o que mudou. Quem decide continua sendo eu.</p>

<h2>Antes que perguntem: e a Aloy?</h2>
<p>Quem acompanha o blog sabe que eu tenho a <a href="/post/devlog01-aloy-introducao-ao-projeto-aloy">Aloy</a>, minha assistente pessoal local, construída por mim peça por peça e registrada aqui em 26 DevLogs. Então já deixo claro: <strong>a Aloy não foi substituída e a ideia dela continua de pé.</strong></p>
<p>São papéis diferentes. A Aloy é o meu laboratório — é onde eu aprendo construindo: kernel, voz, memória, automação, tudo na minha máquina e sob meu controle. O Riff é a ferramenta pronta que eu uso hoje pra trabalhar, estudar e organizar a vida. É a diferença entre construir o próprio editor pra entender como um editor funciona e usar um editor maduro pra entregar o trabalho do dia. Um ensina, o outro entrega. Não competem.</p>

<h2>Um dia com o Riff</h2>
<p>Não é uma conversa gigante onde eu jogo tudo. Eu organizo por área, cada uma com seu próprio chat e contexto — igual pasta de projeto. Estudos num lugar, treino e dieta em outro, finanças em outro, código em outro. Isso muda tudo, porque o contexto não vira uma sopa.</p>
<ul>
<li><strong>Estudos:</strong> tenho um plano integrado — pesquisa, CS50, inglês, italiano e guitarra — com sessões em horário fixo e lembrete 30 minutos antes de cada uma, no chat da própria área. Quando um lembrete novo aparece, ele “pega carona” num que já existe em vez de virar mais um ping no meu celular.</li>
<li><strong>Registros do dia:</strong> treino, refeições, água, gastos. Eu mando uma mensagem curta e os trackers que eu uso são atualizados na hora. Nada de planilha esquecida que eu prometo preencher no domingo.</li>
<li><strong>Código e projetos:</strong> pesquisa, revisão, tarefas delegadas com critério de pronto. Branch local, build e lint conferidos, screenshot pra eu aprovar — e nada vai pra produção sem meu sim explícito.</li>
<li><strong>Conteúdo:</strong> o vídeo de estreia do meu canal, o <a href="/post/a-viagem-de-um-clique">Camada Nula</a>, saiu de um roteiro meu e virou narração, montagem com diagramas e legendas, thumbnail e pacote de publicação. Eu aprovei cada etapa; a execução pesada foi dele.</li>
</ul>
<p>O ponto não é “a IA faz tudo”. O ponto é que tarefas que antes dependiam da minha memória, da minha disposição e de dez ferramentas soltas viraram um sistema só — com registro, horário e verificação.</p>

<h2>As cinco formas de trabalhar com ele</h2>
<p>Depois de usar todo dia, percebi que meu uso se organiza em cinco modos. Entender qual modo você está usando muda completamente a qualidade do resultado.</p>

<h3>1. Perguntar</h3>
<p>O modo mais simples: dúvida rápida, explicação com exemplo concreto. A técnica aqui é pedir um conceito por vez e mandar ele conferir se eu entendi antes de avançar. Na minha pesquisa, por exemplo, a regra é ele ensinar a partir dos fundamentos, com analogia e exemplo — e nunca confundir “conteúdo apresentado” com “conteúdo que eu realmente aprendi”.</p>

<h3>2. Delegar</h3>
<p>Aqui está o salto. Em vez de pedir passo a passo, eu passo a tarefa inteira com resultado, restrições e limite:</p>
<pre><code>Arruma meu perfil seguindo este plano.
Não publica, não comenta, não manda mensagem.
No fim, me lista exatamente o que mudou.</code></pre>
<p>Ele abre o navegador, faz login com a minha aprovação, executa e volta com o resumo. Delegar bem é uma habilidade: quanto mais claro o limite, menos eu preciso supervisionar.</p>

<h3>3. Construir</h3>
<p>Código, documento, vídeo, página. O rebrand inteiro da minha marca pessoal — <a href="/post/nova-fase-8-bit-chronicles">portfólio, blog</a>, currículo, LinkedIn — saiu com frentes rodando em paralelo enquanto eu aprovava etapa por etapa. A regra de ouro desse modo: <strong>nada é publicado, enviado ou mergeado sem minha aprovação explícita.</strong> Ele prepara tudo até a porta; quem gira a chave sou eu.</p>

<h3>4. Automatizar</h3>
<p>Lembretes, checagens agendadas, monitoramentos. Toda automação minha tem três coisas: hora ou gatilho claro, condição de parada e um lugar certo pra me avisar. Automação sem parada vira spam; automação com método vira sistema nervoso.</p>

<h3>5. Revisar</h3>
<p>Esse é o modo que eu mais protejo. Eu escrevo a primeira versão — texto, ideia, decisão — e ele entra depois como editor e crítico: aponta furo, confere fato e número, sugere corte. A autoria continua minha. Inclusive neste post.</p>

<h2>Problema, solução, resultado</h2>
<p>Pra sair do abstrato, quatro casos reais da minha rotina. Mostro o método, não os meus números — privacidade também faz parte do sistema.</p>
<table>
<thead><tr><th>Problema</th><th>Solução montada</th><th>Resultado</th></tr></thead>
<tbody>
<tr><td>Estudos espalhados, sem constância</td><td>Plano integrado + chats por área + lembretes</td><td>Rotina visível, cobrável e registrada</td></tr>
<tr><td>Controle em planilha esquecida</td><td>Trackers vivos atualizados por mensagem</td><td>Registro em segundos, histórico consultável</td></tr>
<tr><td>Rebrand pessoal travado há meses</td><td>Frentes em paralelo, aprovação por etapa</td><td>Portfólio, blog, currículo e LinkedIn em um dia</td></tr>
<tr><td>Compra técnica com risco de errar a especificação</td><td>Pesquisa com medida, índice e fonte conferidos</td><td>Decisão com número e procedência</td></tr>
</tbody>
</table>

<h2>A parte técnica: o que tem por baixo</h2>
<p>Agora a parte que eu, como dev, acho mais interessante. Um chatbot é um modelo que gera texto numa janela. Um agente pessoal é um sistema. No caso do Muse, do meu ponto de vista de usuário que constrói a própria assistente, as peças são estas:</p>
<p><img src="/images/anatomia-do-riff.svg" alt="Diagrama da anatomia do Riff: Luís delega com resultado, regras e limite; o Riff usa computador, navegador, conectores, memória, subagentes e agenda; o resultado volta verificado e só vira ação com a aprovação do Luís."></p>
<ul>
<li><strong>Modelo:</strong> o cérebro que raciocina, planeja e decide o próximo passo — inclusive decidir que precisa de uma ferramenta antes de responder.</li>
<li><strong>Computador persistente:</strong> ele tem a própria máquina, com arquivos e terminal, que continua existindo entre conversas. É isso que separa agente de chatbot: o trabalho não evapora quando eu fecho a aba.</li>
<li><strong>Navegador próprio:</strong> ele acessa sites, preenche formulário e executa fluxo real — com login aprovado por mim e senha entrando por tela segura, nunca pelo chat.</li>
<li><strong>Conectores:</strong> contas que eu autorizei — GitHub, Notion, Drive, Calendar, Instagram. Ele age dentro do que eu liberei. Quando não liberei, esbarra em permissão como qualquer integração bem feita deve esbarrar.</li>
<li><strong>Memória:</strong> fatos, preferências e decisões que persistem entre conversas. O detalhe importante: ela é <strong>corrigível</strong>. Quando ele erra um detalhe meu, eu corrijo em voz alta e a correção vira regra permanente.</li>
<li><strong>Subagentes:</strong> tarefas longas rodam em segundo plano, em paralelo, enquanto eu faço outra coisa. O resultado volta pra conversa quando fica pronto.</li>
<li><strong>Agenda:</strong> lembretes e checagens recorrentes com horário e condição de parada.</li>
<li><strong>Artefatos vivos:</strong> em vez de texto solto, ele entrega documentos e mini-apps que eu revisito e atualizo — meus trackers de treino, finanças e estudos vivem assim.</li>
<li><strong>Aprovações:</strong> publicar, gastar, apagar ou enviar mensagem em meu nome exige meu sim. Isso não é burocracia; é o que torna a delegação segura.</li>
</ul>
<p>Quem constrói agente, como eu faço com a Aloy, reconhece cada peça dessa lista: runtime, registro de ferramentas, memória de longo prazo, orquestração de sessões, proatividade com agendamento. Ver isso funcionando em produto maduro, todo dia, também virou material de estudo pra mim.</p>

<h2>Técnicas que fazem diferença</h2>
<p>Se eu tivesse que resumir meu método em um playbook curto, seria este:</p>
<ol>
<li><strong>Resultado + restrições + critério de pronto</strong>, em vez de passo a passo. Você contrata o destino e os limites, não o caminho.</li>
<li><strong>Separar explorar de executar.</strong> Primeiro opções e plano; depois, com meu sim, a execução.</li>
<li><strong>Corrigir a memória em voz alta.</strong> Erro corrigido vira regra. Erro ignorado vira padrão.</li>
<li><strong>Exigir verificação.</strong> Fonte primária, total conferido, build passando, screenshot. “Confia” não é evidência — nem de humano, nem de IA.</li>
<li><strong>Pedir artefato vivo, não texto solto.</strong> Um tracker que continua útil amanhã vale mais que dez respostas bonitas hoje.</li>
<li><strong>Automatizar com gatilho e parada claros.</strong> Toda rotina tem hora, condição e fim.</li>
<li><strong>Definir o que ele não faz.</strong> Não publica sem meu sim, não decide minha pesquisa, não escreve por mim quando a graça é eu criar.</li>
</ol>

<h2>Os limites, sem maquiagem</h2>
<p>Seria fácil escrever um post de propaganda. Não é o caso. Ele erra: já inventou peça de roupa que eu não tenho no meu lookbook, já errou total de preço de curso. Por isso verificação é parte do fluxo, não desconfiança — é engenharia.</p>
<p>Ele também esbarra em permissão, em site que bloqueia e em tarefa que simplesmente não é delegável. E privacidade é decisão minha: o que eu conecto, o que eu conto e o que nunca entra em conversa nenhuma.</p>
<p>Mas o risco maior não é técnico, é comportamental: <strong>terceirizar o cérebro e parar de criar por conta própria.</strong> Eu já me peguei recorrendo à IA pra tudo e sem lembrar a última vez que criei algo sozinho. A regra que eu construí a partir disso é simples: a primeira versão é minha — ideia, texto, decisão. Ele edita, critica, executa o repetitivo e me cobra constância. Na minha pesquisa, ele ensina e questiona; quem decide a ciência sou eu.</p>
<blockquote><p>Ferramenta boa amplia o que você faz. Ferramenta mal usada substitui quem você é. A diferença está no método, não no modelo.</p></blockquote>

<h2>Fechando</h2>
<p>O Riff não é mágica, não é substituto de ninguém e não aposentou a Aloy. É uma ferramenta que entrou no meu setup diário — com memória, computador, navegador e limites claros — e o ganho real veio de aprender a delegar com método.</p>
<p>Este é o primeiro post de uma série que quero fazer sobre o assunto: memória na prática, agentes para código, automações que valem a pena e privacidade com permissões. Se você usa IA só pra perguntar, talvez esteja usando 10% da ferramenta.</p>
<p>E a transparência de sempre: este post foi escrito por mim e revisado com o Riff. Seria estranho se fosse o contrário.</p>
<p>E você: já delega alguma tarefa inteira pra uma IA, ou ainda usa só pra perguntar? <strong>Press start.</strong></p>`,
}
