import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "camada-nula-como-fiz-o-primeiro-video-com-o-riff",
  title: "Camada Nula: como fiz o primeiro vídeo do canal com o Riff",
  category: "Tech",
  description:
    "Apresentando o Camada Nula, meu canal faceless de engenharia de software por trás da tela — e os bastidores completos do primeiro vídeo: roteiro, voz gerada, diagramas animados, thumbnail, o bug da abertura e o pacote de publicação, tudo produzido com o Riff, meu agente no Muse, com orçamento zero.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-12-15",
  tags: ["camada-nula", "youtube", "muse", "agentes-de-ia", "bastidores", "video"],
  coverImage: "/images/identidade-camada-nula.svg",
  content: `<p>Fala, pessoal, tudo certo? Hoje eu apresento um projeto novo — e conto como o primeiro vídeo dele foi feito usando o <a href="/post/conhecam-o-riff-como-uso-o-muse-no-dia-a-dia">Riff</a>, meu agente pessoal no Muse. Sem equipe, sem estúdio e com orçamento de exatamente <strong>R$ 0</strong>.</p>

<h2>Conheçam o Camada Nula</h2>
<p>O <strong>Camada Nula</strong> é um canal faceless de engenharia de software. O nome é a tese: entre o clique e a tela existe uma camada inteira de sistema que quase ninguém vê — DNS, rede, servidor, cache, navegador desenhando pixel. É essa camada, a que parece “nula”, que o canal abre e explica.</p>
<p>A promessa é simples: <strong>engenharia de software por trás da tela</strong>. Um conceito por vídeo, com diagrama, sem hype e sem clickbait. O primeiro vídeo, “A viagem de um clique”, segue o caminho completo de abrir um site: o endereço que é nome e não destino, a busca pelo servidor, o pedido HTTP, o HTML como mapa inicial, a renderização, cookies, cache e por que uma página fica lenta. O texto completo dele também está aqui no blog, em <a href="/post/a-viagem-de-um-clique">A viagem de um clique</a> — e o vídeo já está no ar: <a href="https://www.youtube.com/watch?v=pOEHy9QRQzU" target="_blank" rel="noopener noreferrer">A viagem de um clique: o que acontece quando você abre um site?</a>, no canal <a href="https://www.youtube.com/@CamadaNulaTech" target="_blank" rel="noopener noreferrer">youtube.com/@CamadaNulaTech</a>.</p>

<h2>A identidade da marca</h2>
<p>Canal sem rosto precisa de marca com rosto. A identidade do Camada Nula foi desenhada pra ser reconhecível num relance, na miniatura pequena do celular:</p>
<ul>
<li><strong>Símbolo:</strong> as letras <strong>CN</strong> em osso sobre fundo quase preto, dentro de um anel vinho, com um traço vermelho de sinal embaixo. É a foto de perfil, a marca-d'água e o selo de todo vídeo.</li>
<li><strong>Paleta:</strong> fundo <code>#0A0A10</code>, osso <code>#F0EEEB</code>, vinho <code>#A31621</code>, vermelho de sinal <code>#D92632</code> e cinza <code>#A7A7AF</code>. Preto e vinho são a minha identidade Dark Alternative; o vermelho entra só onde precisa chamar o olho.</li>
<li><strong>Tipografia:</strong> caixa alta, peso forte, frase curta. Detalhe técnico em fonte mono. Se não dá pra ler na thumbnail, não entra.</li>
<li><strong>Thumbnail:</strong> uma pergunta grande — “UM CLIQUE. E AÍ?” — um diagrama e zero clickbait. A pergunta é a promessa do vídeo, não uma armadilha.</li>
<li><strong>Voz da marca:</strong> direta, técnica e sem exagero. O canal explica sistema como quem desenha no quadro pra um colega, não como quem vende curso.</li>
</ul>
<p>Banner, foto de perfil, marca-d'água e thumbnail nasceram do mesmo sistema visual — e foi o Riff quem gerou as peças seguindo essas regras, pra eu aprovar ou mandar refazer.</p>

<h2>Como o vídeo foi feito</h2>
<p>O piloto foi desenhado enxuto de propósito: um vídeo longo, três Shorts, sessões curtas e revisão 14 dias depois de publicar antes de decidir o segundo vídeo. Nada de produzir dez vídeos no escuro. O processo, etapa por etapa:</p>

<h3>1. Roteiro e storyboard</h3>
<p>O roteiro foi revisado tecnicamente antes de virar voz — cada afirmação sobre DNS, HTTP e cache conferida — e quebrado em <strong>10 cenas</strong>, cada uma com seu diagrama e sua revelação progressiva. A regra visual: o diagrama se monta enquanto a narração explica, pra tela nunca ficar parada nem adiantar o que ainda não foi dito.</p>

<h3>2. A voz</h3>
<p>O plano original era montar a narração manualmente numa ferramenta de voz. Aí eu mudei de ideia no meio do caminho e perguntei: por que não o próprio Riff narrar? Ele gerou uma amostra em português, eu ouvi, aprovei, e a narração completa saiu dele: <strong>10 blocos</strong>, um por cena, somando 10 minutos e 48 segundos com as pausas, mais os três Shorts narrados. Bloco por cena não é detalhe — é o que permite regravar um trecho sem refazer o vídeo inteiro.</p>

<h3>3. A montagem</h3>
<p>Com roteiro, storyboard e voz prontos, o Riff montou o vídeo inteiro: 1920×1080, 30 fps, as 10 cenas de diagrama com revelações progressivas sincronizadas à narração e <strong>legenda em português queimada na tela</strong> — porque boa parte do público assiste sem som, e legenda não pode ser item opcional.</p>

<h3>4. O bug da abertura</h3>
<p>A primeira versão tinha um problema que só quem assiste percebe: a animação de abertura estava bugada. Eu apontei, pedi uma animação de tecla Enter de verdade — apertou, some — e a v2 voltou corrigida e aprovada. Esse é o padrão de trabalho que eu conto no post do Riff: eu defino resultado e limite, ele executa e mostra, eu reviso e mando ajustar. IA sem revisão humana é só automação de erro.</p>

<h3>5. Shorts e pacote de publicação</h3>
<p>Os três Shorts — abrir um site, API e cache — foram montados na vertical, 1080×1920, com legenda queimada e chamada pro vídeo completo no fim. Junto veio o pacote de publicação: título, descrição, capítulos, tags, comentário fixado e os textos de comunidade da semana de lançamento. Tudo arquivado e organizado, com cada arquivo no seu lugar, pra eu só subir, conferir como não listado e publicar.</p>

<h2>O que eu aprendi produzindo assim</h2>
<ul>
<li><strong>Agente bom é equipe enxuta, não atalho.</strong> O Riff fez voz, montagem, legenda, thumbnail e organização — mas roteiro, revisão técnica, aprovação da voz e o “isso tá bugado, refaz” foram meus. A qualidade mora nessa fronteira.</li>
<li><strong>Orçamento zero não significa acabamento zero.</strong> Significa trocar dinheiro por método: storyboard antes da voz, bloco por cena, legenda sempre, revisão antes de publicar.</li>
<li><strong>Piloto antes de temporada.</strong> Um vídeo, três Shorts e uma revisão com dados reais 14 dias depois. O segundo vídeo — sobre como um serviço de streaming entrega vídeo pra milhões de pessoas — só entra depois dessa revisão.</li>
</ul>
<p>O Camada Nula estreou com <a href="https://www.youtube.com/watch?v=pOEHy9QRQzU" target="_blank" rel="noopener noreferrer">“A viagem de um clique”</a>. Se você já se perguntou o que acontece entre apertar Enter e a página aparecer, esse canal é pra você — assiste ao primeiro vídeo e <a href="https://www.youtube.com/@CamadaNulaTech" target="_blank" rel="noopener noreferrer">se inscreve no Camada Nula</a> pros próximos. E os bastidores de como ele foi feito são exatamente estes: um dev, um agente e uma camada que de nula não tem nada. <strong>Press start.</strong></p>`,
}
