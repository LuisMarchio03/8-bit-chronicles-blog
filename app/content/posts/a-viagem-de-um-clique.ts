import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "a-viagem-de-um-clique",
  title: "A viagem de um clique: o que acontece quando você abre um site",
  category: "Tech",
  description:
    "Você digita um endereço, aperta Enter e a página aparece. Entre uma coisa e outra, DNS, conexão segura, requisições, cache e renderização trabalham escondidos. Este é o mapa completo dessa viagem — o episódio de estreia do canal Camada Nula, em texto.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-12-14",
  tags: ["web", "dns", "http", "navegador", "camada-nula", "fundamentos"],
  coverImage: "/images/a-viagem-de-um-clique.svg",
  // TODO(Luís): quando o Vídeo 1 for publicado no YouTube, cole o ID aqui
  // (a parte depois de "watch?v=") e o embed substitui o placeholder sozinho.
  youtubeId: "",
  content: `<p>Você digita o endereço de um site, aperta Enter e, quase antes de perceber, a página aparece. Parece uma ação simples. Mas, nesse intervalo, o seu dispositivo precisou descobrir para onde enviar a solicitação, estabelecer uma comunicação, pedir arquivos, receber respostas e transformar tudo isso em pixels.</p>
<p>E tem um detalhe que muda a forma de enxergar a web: <strong>a página não chega pronta como uma fotografia</strong>. O navegador recebe peças diferentes e constrói a experiência na sua frente.</p>
<p>Este texto segue uma única viagem — a de um clique. Saímos da barra de endereço, atravessamos a internet e voltamos até a tela, passo a passo. Ele acompanha o episódio de estreia do meu canal, o <a href="https://www.youtube.com/@CamadaNula-d6x">Camada Nula</a>; quando o vídeo for publicado, ele entra incorporado aqui em cima.</p>

<h2>1. O navegador interpreta o endereço</h2>
<p>Tudo começa com a leitura da URL. A parte <code>https</code> indica que a comunicação deve usar HTTP protegido por TLS. O <strong>domínio</strong> é o nome fácil de lembrar. E o <strong>caminho</strong> aponta para um recurso específico — por exemplo, uma página de produtos.</p>
<p>Mas computadores não encaminham tráfego usando nomes como “loja-exemplo.com”. Eles precisam de um endereço de rede. É aí que entra o DNS.</p>

<h2>2. DNS: do nome ao endereço</h2>
<p>O <strong>DNS (Sistema de Nomes de Domínio)</strong> funciona como um serviço de consulta de endereço: você sabe o nome do lugar, mas precisa encontrar para onde enviar a correspondência.</p>
<p>O navegador ou o sistema pode já ter uma resposta recente guardada em cache. Se não tiver, a consulta passa por um <strong>resolvedor DNS</strong>, que busca a informação necessária e retorna um endereço IP.</p>
<blockquote><p>Isso não significa que cada clique sempre começa do zero. Cache, conexões já abertas e outros detalhes podem encurtar o caminho — a sequência deste texto é um modelo didático do que <em>pode</em> acontecer.</p></blockquote>

<h2>3. Conexão e proteção</h2>
<p>Com uma direção de rede em mãos, os dados atravessam redes e equipamentos que encaminham pacotes até o destino — não existe uma linha direta desenhada no mapa.</p>
<p>O navegador precisa então de um canal de comunicação compatível com o servidor. Dependendo do protocolo negociado, a conexão pode usar diferentes transportes: em muitos casos tradicionais, falamos de <strong>TCP com TLS</strong>; o HTTP/3, por exemplo, usa <strong>QUIC sobre UDP</strong>.</p>
<p>A ideia importante não é decorar cada combinação, e sim entender que existe uma etapa de conexão e proteção <em>antes</em> de trocar os dados da página. Com HTTPS, o TLS ajuda a proteger a comunicação e permite verificar a identidade do servidor por meio de certificados, enquanto navegador e servidor negociam os parâmetros do canal seguro. Algumas etapas podem ser reaproveitadas conforme a versão dos protocolos e o estado da conexão — é por isso que uma página pode abrir mais rápido quando você visitou aquele domínio há pouco tempo.</p>

<h2>4. A requisição HTTP</h2>
<p>Com o canal pronto, o navegador envia uma <strong>requisição HTTP</strong> — o protocolo de aplicação usado para pedir recursos e receber respostas. Para carregar a página, ele pode pedir o documento HTML, incluindo informações sobre o recurso desejado e metadados que ajudam o servidor a entender o pedido.</p>
<p>O servidor recebe a mensagem e decide como responder. Talvez entregue um arquivo que já está pronto. Talvez encaminhe o trabalho para outras partes do sistema — uma aplicação, um cache, um banco de dados. Para quem está no navegador, tudo isso pode parecer um único servidor, embora a infraestrutura real possa envolver vários componentes.</p>
<p>A resposta volta com um <strong>código de status</strong> e, quando apropriado, o conteúdo solicitado. Um status 200 costuma indicar sucesso; outros códigos podem indicar redirecionamento, falta de permissão, recurso não encontrado ou erro no servidor.</p>
<p>E aqui está o ponto central: <strong>a resposta não é simplesmente “o site inteiro”</strong>. Muitas vezes, ela é só o primeiro documento.</p>

<h2>5. Uma página, muitas requisições</h2>
<p>O navegador começa a ler o HTML e encontra a estrutura e as referências para outros recursos: arquivos CSS para aparência, JavaScript para comportamento, imagens, fontes e talvez vídeos. Cada referência pode gerar novas requisições — uma página pode conversar com mais de um domínio e buscar diversos arquivos.</p>
<p>O navegador não fica esperando um arquivo terminar para só então começar todo o resto; ele organiza o trabalho conforme as dependências e os recursos disponíveis. O CSS descreve estilos e layout. O JavaScript adiciona comportamento e, em muitos sites, pede dados adicionais depois que a página inicial já começou a aparecer.</p>
<p>Por isso, aquela tela aparentemente única é montada a partir de várias respostas. Se uma imagem demora, o texto pode já estar visível. Se um script demora, partes interativas podem levar mais tempo para funcionar. Essa separação explica por que uma página pode mostrar algo, mas ainda não estar completamente pronta para interação.</p>

<h2>6. Renderização: de arquivos a pixels</h2>
<p>Receber os arquivos é só metade da história. O navegador precisa interpretá-los e desenhar a página.</p>
<p>De forma simplificada, ele transforma o HTML em uma estrutura de elementos e interpreta o CSS para saber como esses elementos devem aparecer. Com essas informações, calcula posições e tamanhos: o que fica em cada linha, qual elemento ocupa qual espaço e como o conteúdo se adapta à tela. Depois, pinta texto, formas e imagens em camadas que podem ser compostas para formar a imagem final.</p>
<p>Esse processo não é uma fila simples e rígida. Navegadores modernos fazem trabalho em paralelo e podem redesenhar partes da página quando o conteúdo muda: uma imagem que chega depois pode alterar o layout; uma animação pode atualizar a tela várias vezes por segundo.</p>
<blockquote><p>É por isso que desempenho não é só “o servidor respondeu rápido”. Também importa quanto o navegador precisa baixar, interpretar, calcular e desenhar no dispositivo do usuário.</p></blockquote>

<h2>7. HTTP não tem memória — cookies têm</h2>
<p>HTTP, no seu núcleo, trata cada pedido como uma mensagem separada. Isso é chamado de <strong>protocolo sem estado</strong>: ele não presume automaticamente que dois pedidos sucessivos pertencem à mesma conversa.</p>
<p>Mas sites precisam lembrar coisas — por exemplo, que você entrou na conta ou colocou um produto no carrinho. Cookies e outros mecanismos podem carregar identificadores que permitem à aplicação associar pedidos a uma sessão. O navegador envia as informações permitidas; o servidor as usa segundo as regras do site.</p>
<p>Isso não quer dizer que todo dado pessoal esteja guardado dentro do cookie. Muitas vezes, ele contém apenas um identificador, enquanto o estado relacionado fica em outro lugar. Também é por isso que cookies têm implicações de privacidade e segurança: o navegador aplica regras sobre escopo, proteção e envio, e os sites precisam configurar esses mecanismos com cuidado.</p>

<h2>8. Cache: nem tudo precisa baixar de novo</h2>
<p>Nem tudo precisa ser baixado de novo em toda visita. O navegador pode manter cópias temporárias de recursos, e servidores intermediários podem fazer cache de conteúdo adequado. Se o recurso ainda é válido conforme as regras de cache, ele pode ser reutilizado; em outros casos, o navegador pergunta se a cópia mudou, e a resposta pode permitir reaproveitar o arquivo ou baixar uma versão nova.</p>
<p>Cache reduz trabalho e pode aproximar o conteúdo do usuário. Mas traz uma pergunta importante: <strong>quando essa cópia deixa de ser válida?</strong> Se a estratégia for ruim, alguém pode ver conteúdo antigo. Se for bem pensada, páginas e imagens abrem mais rápido, com menos tráfego e menos processamento.</p>
<p>É um exemplo de como desempenho depende tanto de decisões de software quanto da distância física e das regras de distribuição.</p>

<h2>9. Quando um site demora, onde está o tempo?</h2>
<p>Quando um site demora, a causa pode estar em qualquer etapa da viagem. A consulta DNS pode levar tempo. A conexão pode estar ruim. O servidor pode estar ocupado. Uma chamada a banco de dados pode demorar. A página pode baixar imagens muito pesadas. Ou o navegador pode estar executando código demais para o dispositivo.</p>
<p>A sensação de lentidão também depende de quando o usuário vê algo útil e consegue interagir: uma página pode começar a aparecer cedo, mas continuar carregando recursos; ou pode baixar tudo rapidamente e ainda gastar tempo calculando um layout complexo.</p>
<p>Por isso, engenheiros medem etapas diferentes: tempo de resposta, tamanho dos arquivos, execução de scripts e comportamento em redes e dispositivos variados.</p>
<blockquote><p>A pergunta correta não é apenas “como deixo o site mais rápido?”, mas “em que parte ele está gastando tempo — e para quem isso acontece?”.</p></blockquote>

<h2>A sequência, resumida</h2>
<p>Na próxima vez que abrir um site, lembre dessa sequência: o navegador <strong>interpreta o endereço</strong>, <strong>localiza o destino</strong>, <strong>prepara uma conexão</strong>, <strong>envia pedidos</strong>, <strong>recebe arquivos</strong> e <strong>constrói a página</strong>.</p>
<ul>
<li><strong>DNS</strong> ajuda a encontrar o servidor;</li>
<li><strong>HTTP</strong> organiza pedidos e respostas;</li>
<li><strong>HTML, CSS e JavaScript</strong> descrevem estrutura, aparência e comportamento;</li>
<li>e o <strong>navegador</strong> transforma essas peças em algo que você pode usar.</li>
</ul>
<p>O clique parece simples porque todas essas camadas trabalham juntas — e ficam escondidas.</p>
<p>Se quiser continuar a viagem, no próximo episódio do <a href="https://www.youtube.com/@CamadaNula-d6x">Camada Nula</a> a gente segue uma dessas peças mais de perto: como uma API conversa com o servidor, ou por que um site pode ficar lento mesmo com servidores potentes. E aqui no blog, o próximo passo natural é o artigo sobre <a href="/post/microservices-scalability-operational-costs-cloud-native">microsserviços, escalabilidade e custo operacional</a> — o que acontece do outro lado dessa requisição.</p>`,
}
