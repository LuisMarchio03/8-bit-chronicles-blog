import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "skydive-agente-ao-vivo",
  title: "Skydive: quando o agente sai do chat e senta do seu lado",
  category: "Tech",
  description:
    "O Skydive, da OpenAI, coloca o ChatGPT para ver sua tela ao vivo, clicar, digitar e navegar nos seus aplicativos enquanto você fala. Neste artigo eu explico o que ele é, a mudança técnica por trás da velocidade, quanto custa, os limites de privacidade e o que isso muda para quem constrói agentes.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-12-24",
  tags: ["openai", "chatgpt", "agentes-de-ia", "computer-use", "automacao", "ferramentas"],
  content: `<p>Fala, pessoal, tudo certo? Hoje o assunto é um lançamento que mexe diretamente com a área em que eu mais tenho trabalhado: agentes de IA que executam tarefas de verdade, e não só respondem texto numa janela de chat.</p>
<p>A OpenAI lançou em dezembro o <strong>Skydive</strong>, uma nova interface dentro do aplicativo desktop do ChatGPT. A ideia é simples de explicar e difícil de executar bem: você diz — por voz ou texto — o que quer fazer no computador, e ele vê a sua tela, clica, digita e navega pelos seus aplicativos em tempo real, enquanto você acompanha, corrige e muda de direção no meio do caminho.</p>
<p>Antes de tudo, a transparência de sempre: <strong>este texto é uma leitura do anúncio e da documentação oficial, não um review de uso.</strong> Não vou fingir que testei o que não testei. O que eu posso fazer — e é o que interessa aqui — é analisar a proposta como dev que constrói agente, usa agente todo dia e sabe onde esse tipo de sistema costuma quebrar.</p>

<h2>O que o Skydive é (e o que ele não é)</h2>
<p>O Skydive não é um modelo novo vendido separadamente, nem um aplicativo solto. Ele é um <strong>modo de operação do ChatGPT no desktop</strong> (macOS e, desde 18 de dezembro, Windows também), apoiado nos avanços de velocidade e uso de computador da família de modelos GPT-6.</p>
<p>Na prática, ele tem dois jeitos de trabalhar:</p>
<ul>
<li><strong>Guiar:</strong> você pergunta “onde eu ativo o modo escuro?” e ele aponta o botão na sua tela, desenha, faz anotação por cima da interface e explica. É um professor olhando por cima do seu ombro.</li>
<li><strong>Executar:</strong> você pede “ativa pra mim” e ele assume o próprio cursor, clica, digita, troca de aplicativo e faz a tarefa — começando, muitas vezes, antes mesmo de você terminar de falar.</li>
</ul>
<p>Esse detalhe de desenhar na tela parece cosmético, mas não é. Um agente que só clica é uma caixa-preta com mouse. Um agente que aponta, anota e mostra o que pretende fazer cria uma superfície de colaboração: você enxerga a intenção antes do clique. Para quem já viu agente errar com confiança, isso vale muito.</p>

<h2>A mudança técnica: do print para o vídeo ao vivo</h2>
<p>Para entender por que esse lançamento importa, vale lembrar como o “uso de computador” funcionava até aqui — na OpenAI e praticamente em todo mundo:</p>
<ol>
<li>O modelo pede uma captura de tela.</li>
<li>Recebe a imagem, decide uma ação e clica.</li>
<li>Pede outra captura para ver o que aconteceu.</li>
<li>Repete. Devagar.</li>
</ol>
<p>É um ciclo de fotos. Cada passo espera o anterior, o modelo nunca vê movimento, nunca vê a página carregando, nunca percebe o tempo passando. Quem já usou computer use sabe a sensação: é como dirigir olhando uma foto da rua a cada dez segundos.</p>
<p>O Skydive troca isso por <strong>um fluxo de vídeo ao vivo de toda a área de trabalho</strong>, transmitido continuamente para o modelo enquanto ele age. A sua voz, quando você fala com ele, também entra como fluxo de áudio direto, sem a etapa de transcrever primeiro e pensar depois. A OpenAI diz que reconstruiu do zero a infraestrutura de inferência e o software que conecta o modelo ao computador, justamente para sustentar esse ritmo.</p>
<blockquote><p>A tela é a pior API do mundo — sem contrato, sem schema, sem garantia nenhuma. Mas é a única interface que todo software já tem. Quem resolve operar a tela em tempo real ganha acesso a tudo que nunca vai ter integração.</p></blockquote>
<p>Esse é o ponto estratégico que eu enxergo: API e MCP são o caminho certo para sistemas que você controla. Mas o mundo real está cheio de software legado, painel interno, ferramenta de nicho e interface que ninguém vai integrar nunca. Um agente que opera a tela como um humano é a ponte universal — feia, frágil e universal.</p>

<h2>Velocidade: os números, com o pé no chão</h2>
<p>A OpenAI divulga números fortes. Vou listá-los do jeito certo: <strong>são medições da própria empresa</strong>, úteis para entender a ordem de grandeza, não para tratar como verdade independente.</p>
<ul>
<li>Reação <strong>17× mais rápida</strong> no modo Padrão e <strong>26×</strong> no modo Mais rápida (só no plano Pro 500), comparando com o mesmo modelo no recurso atual de uso de computador.</li>
<li>No benchmark OSWorld 2.1, que pede para a IA concluir tarefas em softwares reais, o Skydive levou cerca de <strong>2 minutos por tarefa</strong>, contra 11 minutos do modo anterior — com precisão semelhante. O tempo médio de uma pessoa nas mesmas tarefas é de 1,6 hora.</li>
</ul>
<p>Repara no que o número realmente diz: <strong>a precisão não deu um salto; o tempo despencou.</strong> Isso muda a natureza da ferramenta. Um agente que leva 11 minutos por tarefa é algo que você delega e esquece. Um agente que responde no ritmo da conversa é algo com quem você trabalha junto, corrigindo no meio. Velocidade, aqui, não é conforto — é o que transforma delegação em colaboração.</p>
<p>E o limite óbvio continua valendo: o Skydive ainda precisa esperar aplicativo abrir, página carregar e prévia renderizar. Ele acelera a decisão, não a física do seu computador.</p>

<h2>Trabalhar <em>com</em>, não só delegar <em>para</em></h2>
<p>Quem acompanha o blog sabe que eu uso um agente pessoal todos os dias — contei isso no post <a href="/post/conhecam-o-riff-como-uso-o-muse-no-dia-a-dia">Conheçam o Riff</a> — e que construo a minha própria assistente, a <a href="/post/devlog01-aloy-introducao-ao-projeto-aloy">Aloy</a>, como laboratório. O modelo que funciona para mim é o da <strong>delegação assíncrona com limite claro</strong>: eu passo resultado, restrições e critério de pronto; o agente executa em segundo plano, com computador e navegador próprios; o resultado volta verificado; e nada é publicado, enviado ou apagado sem meu sim explícito.</p>
<p>O Skydive propõe o modelo oposto e complementar: <strong>operação síncrona, na sua tela, com você olhando</strong>. Não é melhor nem pior — resolve outro problema:</p>
<table>
<thead><tr><th></th><th>Agente assíncrono (delegar)</th><th>Skydive (operar junto)</th></tr></thead>
<tbody>
<tr><td>Onde trabalha</td><td>No computador dele, em segundo plano</td><td>Na sua tela, na sua frente</td></tr>
<tr><td>Seu papel</td><td>Definir resultado e limite; aprovar no fim</td><td>Dirigir, corrigir e interromper durante</td></tr>
<tr><td>Melhor para</td><td>Tarefa longa, repetitiva, verificável</td><td>Software sem API, aprendizado, tarefa visual</td></tr>
<tr><td>Risco principal</td><td>Executar errado longe dos seus olhos</td><td>Executar rápido demais perto dos seus olhos</td></tr>
</tbody>
</table>
<p>Eu não vejo esses modelos competindo. Vejo um sistema maduro usando os dois: delega o que é longo e auditável, opera junto o que é visual e exploratório. A pergunta que fica para quem constrói agente — e eu me incluo — é como juntar os dois sem perder o que cada um tem de bom: a velocidade do ao vivo com a permissão, o registro e a aprovação do assíncrono.</p>

<h2>Quem pode usar e quanto custa</h2>
<p>No lançamento, o acesso é para planos altos: <strong>Pro 100, Pro 200 e Pro 500</strong> (fora do Espaço Econômico Europeu, Reino Unido e Suíça) e assento <strong>Premium do ChatGPT Business</strong> no mundo todo. No Mac, exige macOS 26 ou posterior.</p>
<p>Tem uma janela de teste: na promoção de fim de ano, assinantes do <strong>ChatGPT Plus</strong> fora daquelas regiões — o Brasil está dentro — e assentos Standard do Business podem usar até <strong>60 minutos por semana</strong> na velocidade Padrão, com liberação gradual, até <strong>2 de janeiro de 2027</strong>. Depois disso, sem upgrade, o acesso acaba mesmo sobrando minuto.</p>
<p>O detalhe que merece atenção é como o uso é cobrado. O Skydive <strong>compartilha a cota do seu plano com o ChatGPT Work e o Codex</strong> — e o tempo em que ele fica só escutando em segundo plano também conta, mesmo sem você falar nada. Se você dedicasse a cota inteira só a ele, a conta da OpenAI é esta:</p>
<table>
<thead><tr><th>Plano</th><th>Skydive por semana (cota cheia)</th></tr></thead>
<tbody>
<tr><td>Pro 100</td><td>5 horas</td></tr>
<tr><td>Pro 200</td><td>10 horas</td></tr>
<tr><td>Pro 500 (Padrão)</td><td>25 horas</td></tr>
<tr><td>Pro 500 (Mais rápida)</td><td>2,7 horas</td></tr>
<tr><td>Business Premium</td><td>5 horas</td></tr>
<tr><td>Plus (promoção até 02/01/2027)</td><td>1 hora</td></tr>
</tbody>
</table>
<p>Acabou a cota? Dá para continuar com créditos: 50 créditos por minuto na velocidade Padrão e dez vezes isso na Mais rápida. E um comportamento que eu achei bem desenhado: ao bater 50% da cota, ele <strong>pausa, para de escutar e pergunta se você quer continuar</strong>. Agente rápido sem freio de custo é só um jeito novo de tomar susto na fatura.</p>

<h2>Privacidade e segurança: a parte que importa</h2>
<p>Vamos ao ponto que decide se uma ferramenta dessas entra no meu computador. O Skydive vê a sua tela inteira e ouve o seu microfone. Isso é, por definição, a permissão mais sensível que existe num desktop. O que a OpenAI afirma:</p>
<ul>
<li><strong>Vídeo e áudio da sessão não são armazenados nem retidos</strong>, e nada do aplicativo Skydive é usado para treinar modelos.</li>
<li>Ele só vê o que está na sua tela naquele momento e só ouve quando está ligado e em modo de escuta.</li>
<li>As proteções de segurança foram refeitas para verificar em tempo real o que ele está prestes a dizer ou fazer, podendo bloquear a ação antes de ela acontecer.</li>
<li>Ele pausa e pede revisão antes de ações como <strong>enviar uma mensagem ou excluir arquivos permanentemente</strong>.</li>
</ul>
<p>Agora as nuances que o anúncio não grita, mas a documentação mostra. A OpenAI pode reter <strong>transcrição do que foi pedido, um resumo em texto do que estava na tela e um registro das ações</strong> se as verificações de segurança identificarem risco. E se o Skydive abrir uma conversa no ChatGPT ou no Codex, essa conversa segue as configurações de treinamento normais da sua conta.</p>
<p>Outra nuance honesta da documentação: mexer o mouse ou digitar <em>pode</em> pausar o Skydive, mas <strong>algumas ações podem continuar</strong>, e quando você para de mexer, ele pode retomar o ponteiro. Ou seja: o “você assume o controle a qualquer momento” do marketing é verdade no espírito, mas o botão que encerra de verdade é o Stop (ou Esc duas vezes). Quem for usar precisa saber disso antes, não depois.</p>
<blockquote><p>Permissão de tela inteira não é uma configuração. É uma decisão de confiança — e confiança, em sistema, se constrói com limite verificável, não com promessa bonita.</p></blockquote>

<h2>Os limites, sem maquiagem</h2>
<p>Seria fácil escrever um post de propaganda. Não é o caso. O que eu vejo de limite real:</p>
<ul>
<li><strong>Precisão não acompanhou a velocidade.</strong> Pelos próprios números, ele acerta parecido com antes — só que muito mais rápido. Erro rápido na sua tela continua sendo erro, e agora com menos tempo para você intervir.</li>
<li><strong>A tela é entrada não confiável.</strong> Tudo que aparece no seu monitor — site, documento, mensagem de terceiro — vira contexto para o agente. Quem constrói agente sabe: conteúdo que o modelo lê não pode virar ordem que o modelo obedece. Esse é o problema de segurança mais difícil dessa categoria, e nenhum anúncio resolve ele por você.</li>
<li><strong>Custo de escuta.</strong> Cobrar pelo tempo ouvindo em segundo plano muda o comportamento de uso: deixar o Skydive aberto “só por perto” queima a mesma cota do seu Codex. É um medidor rodando.</li>
<li><strong>Acesso ainda é de nicho.</strong> Plano Pro, macOS recente ou Windows, regiões de fora, promoção com data para acabar. Para a maioria das pessoas, hoje, é um vídeo de demonstração — não uma ferramenta.</li>
<li><strong>Auditoria fraca por desenho.</strong> Não reter vídeo e áudio protege a privacidade, mas também significa que, se algo der errado, o registro do que aconteceu é um resumo em texto. Para uso pessoal, ok. Para trabalho sério em equipe, eu ia querer trilha de execução de verdade: o que foi clicado, com qual permissão, aprovado por quem.</li>
</ul>

<h2>O que isso muda para quem constrói agentes</h2>
<p>Eu construo agente por dois motivos: aprender como a coisa funciona por dentro e, um dia, vender isso como produto. Então a pergunta que eu faço diante de um lançamento desses não é “ficou legal?”, é “o que isso faz com o tabuleiro?”.</p>
<p>Minha leitura, em três pontos:</p>
<ol>
<li><strong>Operar a tela virou commodity de fronteira.</strong> Se a OpenAI entrega computer use em tempo real dentro do ChatGPT, “meu agente clica nas coisas” deixa de ser diferencial de produto. O diferencial migra para o que cerca o clique: permissão por ferramenta, aprovação humana, execução auditável, memória e contexto do seu trabalho.</li>
<li><strong>Velocidade vira requisito de experiência.</strong> Depois de ver um agente responder no ritmo da conversa, voltar para o ciclo print-clique-print vai parecer discada. Quem constrói agente síncrono vai ter que pensar em fluxo contínuo de percepção, não em requisição e resposta.</li>
<li><strong>Confiança vira o produto.</strong> Quanto mais rápido e mais dentro da sua máquina o agente fica, mais o valor está nos freios: pausar antes do irreversível, mostrar intenção antes do clique, registrar o que foi feito, respeitar limite sem precisar ser lembrado. É exatamente a camada em que eu tenho apostado no meu próprio workspace de agentes — e ver a OpenAI desenhar freios parecidos (pausa de cota, revisão antes de enviar/excluir, Stop sempre visível) me diz que o caminho está certo.</li>
</ol>

<h2>Fechando</h2>
<p>O Skydive não aposenta o agente assíncrono que eu uso todo dia, nem resolve sozinho o problema de confiança de deixar uma IA dentro do computador. O que ele faz — e faz bem, pelo que a documentação mostra — é provar que <strong>operar o computador junto com a IA, em tempo real, virou viável</strong>. A partir daqui, a disputa não é mais quem clica mais rápido. É quem clica com permissão, com registro e com o humano no controle de verdade.</p>
<p>Quando a janela do Plus estiver aberta para a minha conta, eu testo com tarefa real e volto aqui com o que funcionou e o que quebrou — com número e evidência, do jeito que esse blog gosta.</p>
<p><strong>Fontes:</strong> <a href="https://openai.com/pt-BR/index/meet-skydive/">Conheça o Skydive (OpenAI)</a> e <a href="https://help.openai.com/articles/20001745">Using Skydive on Mac and Windows (Central de Ajuda da OpenAI)</a>, consultadas em 24 de dezembro de 2026.</p>
<p>E você: deixaria uma IA ver sua tela e clicar por você, ou prefere delegar e aprovar no fim? <strong>Press start.</strong></p>`,
}
