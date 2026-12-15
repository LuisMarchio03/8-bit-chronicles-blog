import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "devlog31-aloy-apps-controladas-por-catalogo",
  title: "DevLog #31 – Aloy: Apps controladas por catálogo",
  category: "DevLog",
  description:
    "DevLog #31 da Aloy. Em vez de escrever uma ferramenta pra cada ação, cada aplicativo meu publica um catálogo de operações com nível de risco, e a Aloy descobre, valida e executa — com confirmação que o modelo nunca decide. Ação nova no app vira ação da assistente sem release novo.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-11-13",
  tags: ["aloy", "agentes", "ferramentas", "api", "arquitetura", "seguranca"],
  series: "aloy",
  content: `<p>Fala, pessoal, tudo certo? Este devlog é sobre o problema mais interessante que a Aloy v3 enfrentou: como uma assistente mexe nos seus outros aplicativos sem virar uma coleção infinita de ferramentas escritas à mão.</p>
<p>O caso concreto: meu app de estudos guarda rotina, metas, certificações e tarefas. Meu app de treino e finanças tem mais de cem operações. Eu queria pedir por voz “o que eu estudo hoje?”, “marca o bloco como feito”, “registra 300 ml de água” — e, no limite, <em>tudo</em> que esses apps fazem.</p>

<h2>O caminho que não escala</h2>
<p>O caminho óbvio é escrever uma ferramenta pra cada ação. Ele quebra em três lugares:</p>
<ul>
<li><strong>Não escala:</strong> mais de cem operações num app só, e cada ação nova pediria um release da Aloy no PC e no celular.</li>
<li><strong>Enche a sessão:</strong> declarar cem ferramentas de uma vez pro modelo de voz é desperdício de contexto e de atenção.</li>
<li><strong>Duplica regra:</strong> os apps têm regras próprias — repetição espaçada, o que estudar hoje, edição parcial. Recalcular isso na assistente cria a segunda fonte da verdade que este projeto já aprendeu a temer.</li>
</ul>
<p>Antes do catálogo, a integração de estudos nasceu com três ferramentas específicas: estudo de hoje, plano de estudo e marcar como feito, no PC e no celular, com aviso dez minutos antes de cada bloco só por notificação — nunca voz, porque aviso de estudo não precisa falar. Funcionou. E foi exatamente esse sucesso que mostrou o teto: eu queria o app inteiro, não três atalhos.</p>

<h2>Cada app publica o próprio catálogo</h2>
<p>A solução generaliza: <strong>cada aplicativo publica um catálogo de operações</strong>, num contrato igual pra todos. O catálogo diz o nome de cada operação, uma descrição escrita pro modelo entender quando usá-la, os parâmetros com tipo e descrição de cada um, e o <strong>nível de risco</strong> da ação.</p>
<p>Do lado da Aloy, só duas ferramentas genéricas por app:</p>
<ul>
<li><strong>Buscar operações:</strong> sem busca, lista tudo que o app sabe fazer; com busca, devolve as que casam, com parâmetros e nível.</li>
<li><strong>Executar:</strong> recebe a operação e os argumentos, confere contra o catálogo — existe? obrigatórios presentes? tipos certos? — e chama o app.</li>
</ul>
<p>A regra de domínio roda <strong>no servidor do app</strong>, sempre. Editar é parcial porque o servidor junta com o que já existe. Cálculo é feito lá. A Aloy nunca recalcula regra de app — ela é a boca e a mão, não o cérebro do outro sistema. E erro volta como frase em português que ela pode repetir em voz, porque quem está do outro lado está cozinhando, não lendo stack trace.</p>
<p>O catálogo é lido quando o cérebro sobe e guardado localmente, pra funcionar se o app estiver fora do ar. As três ferramentas específicas de estudo continuam existindo como atalho rápido de voz. Atalho pra frequência, catálogo pra cobertura.</p>

<h2>Nível declarado pelo app, imposto pela Aloy</h2>
<p>A parte que eu considero o coração do desenho: cada operação declara seu nível, e quem impõe é a Aloy.</p>
<ul>
<li><strong>Livre:</strong> executa e informa na barra. Registrar água, marcar bloco, consultar plano.</li>
<li><strong>Confirmar:</strong> tudo que apaga, desfaz, substitui em massa ou não tem volta. A operação <em>não executa</em>: a Aloy guarda a ação pendente, mostra na barra o que vai fazer e pergunta. Só executa se a <strong>minha própria fala</strong> seguinte — ou meu clique — for a confirmação, em até 15 segundos, no mesmo aparelho, pra aquela ação. Qualquer outra fala cancela.</li>
<li><strong>Nunca:</strong> autenticação, senha, segundo fator, sessões e tokens nem entram no catálogo. O que não é publicado não pode ser pedido.</li>
</ul>
<p>Nível desconhecido vale “confirmar” — na dúvida, pergunta. E a Aloy guarda uma lista local que vence o catálogo: se um app declarar como livre algo que eu considero perigoso, a minha lista manda. Confiança no catálogo, com veto meu.</p>
<blockquote><p>O modelo propõe. O cérebro dispõe. Quem confirma sou eu.</p></blockquote>
<p>Esse desenho importa porque o celular tem uma porta aberta conhecida: o contrato do launcher permite que outros apps mandem texto pra Aloy. Ação livre um app externo até alcança — registrar água indevida é o pior cenário. Ação de confirmar exige minha fala ou meu toque, então pedido externo não basta. O risco foi desenhado, não descoberto depois.</p>

<h2>O que o catálogo compra</h2>
<p>Ação nova no app vira ação da Aloy <strong>sem release da Aloy</strong>: basta entrar no catálogo. O app ganha testes do contrato — toda operação com descrição e esquema válidos — e as regras ficam num lugar só, onde a assistente e os clientes as encontram.</p>
<p>É, no fundo, a mesma lição do <a href="/post/devlog27-aloy-memoria-virou-grafo">grafo de memória</a>: vocabulário fechado e fronteira clara libertam. Ferramenta com contrato é o que separa agente útil de agente perigoso — e foi essa fronteira que me deixou confortável pra dar à Aloy as chaves dos meus próprios apps. <strong>Press start.</strong></p>`,
}
