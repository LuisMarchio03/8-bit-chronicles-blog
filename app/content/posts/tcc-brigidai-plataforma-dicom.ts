import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "tcc-brigidai-plataforma-dicom",
  title: "TCC + BrigidAI: a plataforma é a contribuição",
  category: "DevLog",
  description:
    "Meu TCC (2025) foi Arquitetura e MLOps para Classificação de Imagens de RM no Diagnóstico da Doença de Parkinson. A BrigidAI é a plataforma construída nele — C#/.NET, ML.NET e ResNet50 sobre imagens DICOM, prova de conceito sem validação clínica.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-12-14",
  tags: ["tcc", "brigidai", "dicom", "ia-medica", "mlops", "parkinson", "pesquisa"],
  series: "brigid",
  content: `<p>Todo projeto grande tem duas histórias: a que a gente conta no resumo e a que realmente aconteceu. Este post é a segunda — a do meu <strong>TCC</strong> e da <strong>BrigidAI</strong>, a plataforma construída nele e que estou retomando agora, com mais rigor do que da primeira vez.</p>
<p>Já deixo o estado das coisas na mesa, porque honestidade aqui é parte do método: a BrigidAI é uma <strong>prova de conceito</strong>: os experimentos do TCC usaram conjunto sintético para validação funcional. Não é um produto validado, não é uma ferramenta clínica, e nenhum número deve ser lido como resultado clínico. O que existe é uma arquitetura modular implementada, modelos comparados e um pipeline de MLOps desenhado para o caminho até a validação real.</p>

<h2>O TCC: arquitetura e MLOps para Parkinson</h2>
<p>Meu trabalho de conclusão de curso, na graduação em Sistemas de Informação pela UNIFIMES (2025, orientação de Rodolfo Souza Frutuoso), foi <strong>Arquitetura e MLOps para Classificação de Imagens de RM no Diagnóstico da Doença de Parkinson</strong>.</p>
<p>O problema é duplo. De um lado, classificar imagens de ressonância magnética com redes profundas — ParkinsonCNN com backbone ResNet50, um modelo ensemble e um baseline em RandomForest — sem cair na caixa-preta. Do outro, manter esse modelo confiável fora do laboratório: reprodutibilidade, monitoramento, explicabilidade e governança de dados sensíveis de saúde. É aí que o MLOps entra.</p>

<h2>BrigidAI: a plataforma do TCC</h2>
<p>A <strong>BrigidAI</strong> é a plataforma construída no trabalho: arquitetura modular em cinco camadas (API, dados, dados médicos, ML e treinamento), implementada em <strong>C#/.NET com ML.NET</strong>. Ela recebe imagens de RM em DICOM, pré-processa para 224×224×3, classifica e devolve probabilidade e metadados para auditoria, com pipeline de coleta, treinamento, validação, deploy e monitoramento contínuo.</p>
<p>E aqui a história fica interessante, porque a concepção original — a que eu mesmo escrevi — <strong>errou em pontos que uma banca hostil derrubaria</strong>: alegações que a modalidade de imagem não sustenta, uma pergunta pré-clínica que um classificador comum não responde e uma stack escolhida por conforto, não por adequação. A autópsia completa está no <a href="/post/devlog01-brigid-voltando-ao-tcc">DevLog #01 do BrigidAI</a>, e eu recomendo a leitura: registrar o erro foi mais útil do que publicar a versão limpa.</p>

<h2>A virada de enquadramento</h2>
<p>A reformulação inverte o que é fim e o que é meio. A tese deixa de ser “minha rede neural acerta X%” — uma alegação frágil e saturada na literatura — e passa a ser:</p>
<blockquote><p><strong>Modelos de IA médica morrem no caminho do laboratório para o hospital.</strong> A contribuição é uma plataforma reprodutível, auditável e integrável a PACS via DICOM que fecha essa lacuna, com Parkinson como estudo de caso.</p></blockquote>
<p>Dentro dela, o núcleo científico é a <strong>generalização entre centros e fabricantes de scanner</strong>: treinar em um conjunto de sites, testar em outros nunca vistos e medir quanto o desempenho desaba — porque ele quase sempre desaba, e quase ninguém reporta. Quantificar essa queda com honestidade vale mais do que mais um percentual alto que ninguém reproduz.</p>
<p>E é aqui que o TCC e a BrigidAI se encontram de novo: uma plataforma assim é, por natureza, um sistema com componentes de perfis distintos — ingestão, pré-processamento, inferência, auditoria. As decisões de arquitetura e MLOps do TCC não são teoria distante; são as decisões que esse projeto precisa sustentar de verdade.</p>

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
