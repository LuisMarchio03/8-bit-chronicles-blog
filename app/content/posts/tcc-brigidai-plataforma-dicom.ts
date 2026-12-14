import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "tcc-brigidai-plataforma-dicom",
  title: "TCC + BrigidAI: a plataforma é a contribuição",
  category: "DevLog",
  description:
    "Meu TCC estudou microsserviços, escalabilidade e custo em arquiteturas cloud-native aplicadas a imagens médicas DICOM. O BrigidAI é o projeto que nasceu dele — uma plataforma de análise DICOM com machine learning, hoje em fase de proposta, pesquisa e desenvolvimento. Sem fingir validação que ainda não existe.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-12-14",
  tags: ["tcc", "brigidai", "dicom", "ia-medica", "microsservicos", "cloud-native", "pesquisa"],
  series: "brigid",
  content: `<p>Todo projeto grande tem duas histórias: a que a gente conta no resumo e a que realmente aconteceu. Este post é a segunda — a do meu <strong>TCC</strong> e do <strong>BrigidAI</strong>, o projeto que nasceu dele e que estou retomando agora, com mais rigor do que da primeira vez.</p>
<p>Já deixo o estado das coisas na mesa, porque honestidade aqui é parte do método: o BrigidAI é uma <strong>proposta em pesquisa e um projeto em desenvolvimento</strong>. Não é um produto validado, não é uma ferramenta clínica, e nenhum número deste post deve ser lido como resultado. O que existe é uma pergunta bem formulada, uma arquitetura pensada e fundações sendo construídas na ordem certa.</p>

<h2>O TCC: microsserviços onde o custo importa</h2>
<p>Meu trabalho de conclusão de curso, na graduação em Sistemas de Informação pela UNIFIMES, estudou <strong>microsserviços, escalabilidade e custo operacional em arquiteturas cloud-native</strong> — aplicados a um domínio em que essas três palavras deixam de ser abstração: <strong>imagens médicas no padrão DICOM</strong>.</p>
<p>Imagens médicas são grandes, numerosas e sensíveis. Um sistema que as recebe, armazena, processa e serve para análise tem picos de carga, componentes com perfis de consumo muito diferentes entre si e uma conta de nuvem que pune quem escala tudo junto. É exatamente o cenário em que a pergunta do TCC faz sentido: <em>quando dividir em serviços independentes realmente ajuda a escalar e a controlar custo — e quando só adiciona complexidade?</em></p>
<p>Essa pergunta continua viva no blog: o artigo <a href="/post/microservices-scalability-operational-costs-cloud-native">sobre o impacto dos microsserviços na escalabilidade e no custo operacional</a> é a versão pública e resumida dessa linha de estudo.</p>

<h2>BrigidAI: do TCC para uma plataforma</h2>
<p>O <strong>BrigidAI</strong> é a continuação prática dessa pesquisa: uma <strong>plataforma de análise de imagens DICOM com machine learning</strong>, pensada para o caminho que modelos de IA médica precisam percorrer entre o laboratório e o hospital — ingestão padronizada via DICOM, processamento reprodutível, inferência auditável e integração com o ecossistema que os hospitais já usam (PACS, Windows, .NET).</p>
<p>O estudo de caso científico é o apoio à investigação da <strong>Doença de Parkinson a partir de ressonância magnética</strong>. E aqui a história fica interessante, porque a concepção original — a que eu mesmo escrevi — <strong>errou em pontos que uma banca hostil derrubaria</strong>: alegações que a modalidade de imagem não sustenta, uma pergunta pré-clínica que um classificador comum não responde e uma stack escolhida por conforto, não por adequação. A autópsia completa está no <a href="/post/devlog01-brigid-voltando-ao-tcc">DevLog #01 do BrigidAI</a>, e eu recomendo a leitura: registrar o erro foi mais útil do que publicar a versão limpa.</p>

<h2>A virada de enquadramento</h2>
<p>A reformulação inverte o que é fim e o que é meio. A tese deixa de ser “minha rede neural acerta X%” — uma alegação frágil e saturada na literatura — e passa a ser:</p>
<blockquote><p><strong>Modelos de IA médica morrem no caminho do laboratório para o hospital.</strong> A contribuição é uma plataforma reprodutível, auditável e integrável a PACS via DICOM que fecha essa lacuna, com Parkinson como estudo de caso.</p></blockquote>
<p>Dentro dela, o núcleo científico é a <strong>generalização entre centros e fabricantes de scanner</strong>: treinar em um conjunto de sites, testar em outros nunca vistos e medir quanto o desempenho desaba — porque ele quase sempre desaba, e quase ninguém reporta. Quantificar essa queda com honestidade vale mais do que mais um percentual alto que ninguém reproduz.</p>
<p>E é aqui que o TCC e o BrigidAI se encontram de novo: uma plataforma assim é, por natureza, um sistema distribuído com componentes de perfis distintos — ingestão, pré-processamento, inferência, auditoria. As decisões de arquitetura, escalabilidade e custo estudadas no TCC não são teoria distante; são as decisões que esse projeto vai precisar tomar de verdade.</p>

<h2>As regras que não se negociam</h2>
<p>Pesquisa com imagem médica tem armadilhas conhecidas que inflam resultados sem dar erro nenhum. As regras do projeto existem para que o código impeça o que a boa intenção não impediria sob prazo:</p>
<ul>
<li><strong>Um sujeito, um volume.</strong> Divisão de dados sempre por sujeito — fatias do mesmo paciente em treino e teste ensinam a rede a reconhecer a pessoa, não a doença. Um teste no CI falha se qualquer sujeito aparecer em dois conjuntos.</li>
<li><strong>Estatística de normalização só vê o treino.</strong> Calcular média e desvio sobre o dataset inteiro vaza o teste para dentro do treino de forma invisível.</li>
<li><strong>Número bom demais é sintoma.</strong> Desempenho muito acima do que a literatura séria reporta é tratado como bug presumido: procura-se o vazamento antes de comemorar.</li>
<li><strong>Nada de exclusão silenciosa.</strong> Todo sujeito excluído no pré-processamento é contabilizado com causa, e o fluxograma de exclusões é gerado a partir do log — nunca escrito à mão.</li>
<li><strong>Nunca reportar acurácia crua</strong> em dataset desbalanceado: métricas adequadas (AUC, AUPRC, acurácia balanceada) ou nada.</li>
</ul>

<h2>Onde o projeto está — sem maquiagem</h2>
<p>Na retomada, o trabalho começou pelas fundações de dados: ingestão e inventário do acervo de imagens, com um critério de elegibilidade que <strong>sinaliza em vez de descartar</strong> — justamente para não cair na exclusão silenciosa. Nada de modelo ainda, e é de propósito: se as fundações de dados estiverem erradas, todo número que vier depois é ficção.</p>
<p>O que vem a seguir é o que os próximos DevLogs vão registrar: a plataforma crescendo por camadas, as decisões de arquitetura sendo tomadas (e algumas, provavelmente, refeitas) e o estudo de generalização entre centros saindo do papel. Um mestrado é um desdobramento possível dessa linha — possível, não prometido.</p>
<p>Se você trabalha com backend, arquitetura ou software médico e quer trocar ideia sobre DICOM, PACS ou IA que sobrevive fora do notebook, me encontra no <a href="https://github.com/LuisMarchio03">GitHub</a> e no <a href="https://www.linkedin.com/in/lu%C3%ADs-gabriel-marchi%C3%B3-batista-4a8b58287/">LinkedIn</a>. E para acompanhar a construção, o próximo capítulo é o <a href="/post/devlog01-brigid-voltando-ao-tcc">DevLog #01</a> — a autópsia que tornou este post possível.</p>`,
}
