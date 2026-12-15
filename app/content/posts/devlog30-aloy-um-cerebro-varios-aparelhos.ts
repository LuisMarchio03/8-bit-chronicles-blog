import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "devlog30-aloy-um-cerebro-varios-aparelhos",
  title: "DevLog #30 – Aloy: Um cérebro, vários aparelhos",
  category: "DevLog",
  description:
    "DevLog #30 da Aloy. Cérebro no PC rodando igual em Windows e Linux, dados que sobrevivem à formatação, barra que não rouba o foco, e o celular que ganhou cérebro próprio pra cozinhar comigo mesmo com o PC desligado — mais agenda por voz e integração com o launcher.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-11-13",
  tags: ["aloy", "rust", "windows", "linux", "android", "celular"],
  series: "aloy",
  content: `<p>Fala, pessoal, tudo certo? A Aloy v3 mora em mais de um lugar: PC com Windows, PC com Linux e celular. Este devlog é sobre como ela continua sendo <em>uma</em> assistente atravessando todos eles — e sobre a decisão que mudou no meio do caminho.</p>

<h2>O cérebro mora no PC</h2>
<p>O único aparelho ligado o tempo todo é o PC, então é lá que o cérebro mora. Com um detalhe que desenha tudo: meu PC é formatado de tempos em tempos e alterna entre Windows e Linux. Não é dual boot — é um sistema de cada vez, e a Aloy precisa sobreviver à troca.</p>
<ul>
<li><strong>Dados numa pasta só</strong>, em formato independente do sistema: banco local pros dados, arquivo de configuração legível pro resto. Nada espalhado pelo sistema, nada preso a um dos dois mundos.</li>
<li><strong>Backup cifrado antes de subir</strong>, com frase-senha minha. Esqueceu a frase, o backup não abre — nem pra mim, nem pra quem pegar o arquivo.</li>
<li><strong>Restauração no instalador:</strong> instala, entra na conta, digita a frase, e ela volta igual — memória, configurações e aparelhos pareados.</li>
<li><strong>Paridade testada:</strong> toda fatia só fica pronta rodando nos dois sistemas. O cérebro não sabe em qual sistema está; o que muda fica atrás de uma interface comum, uma implementação por sistema.</li>
</ul>
<p>Tudo em Rust, um processo só no PC: cérebro, agente, barra e ícone. A barra merece menção: ela fica sempre por cima, presa ao rodapé, <strong>sem roubar o foco</strong> de quem está digitando. Parece detalhe, mas assistente que rouba seu teclado no meio de uma frase é assistente que você desinstala na primeira semana. No Linux ela é uma superfície própria do compositor; no Windows, uma janela que o sistema sabe que não deve ativar. Mesmo comportamento, duas engenharias.</p>
<p>No Windows ela ganhou o pacote completo: atalho global configurável, ícone de estado na bandeja, subir no login, mídia e volume pelas APIs do sistema, abrir app pelo Menu Iniciar e pela Store, gravação de tela com aviso. E a luz da casa entrou pela rede local, direto na lâmpada — a primeira fatia, substituir a Alexa, fechando o ciclo que o <a href="/post/devlog28-aloy-recomeco-trabalho-real">DevLog #28</a> prometeu.</p>

<h2>O celular mudou de ideia</h2>
<p>O desenho original fazia do celular só microfone e alto-falante do cérebro no PC: ele mandava o áudio, o PC conversava, a resposta voltava. Elegante no papel. Aí veio o primeiro trabalho real do celular e derrubou o desenho inteiro: <strong>cozinhar</strong>.</p>
<blockquote><p>“Aloy, iniciar receita bolo de cenoura.” “O que faço primeiro?” “Quanto de leite?”</p></blockquote>
<p>Na cozinha, o PC pode estar desligado. Exigir PC ligado e canal de rede pronto pra eu fazer um bolo é exatamente o tipo de infraestrutura antes do uso que a v3 nasceu pra evitar. Então a decisão inverteu: <strong>o celular roda o cérebro inteiro</strong>, o mesmo código do PC, falando direto com o serviço de voz, com as ferramentas que fazem sentido lá. Funciona sem o PC. A sessão de conversa é a mesma máquina de estados — ouvindo, pensando, agindo, falando — com a barra trocada pela tela do app.</p>
<p>O preço foi assumido de olhos abertos: duas memórias que podem divergir até existir sincronização, e a chave do serviço morando em dois aparelhos. Troca justa por um bolo de cenoura sem depender de PC ligado.</p>

<h2>Launcher, agenda e o rosto na tela inicial</h2>
<p>Minha tela inicial é um launcher alternativo, feito por um amigo, que já tinha um contrato pra IAs se plugarem. A Aloy usa esse plugue como ele é: tocar no símbolo abre ela ouvindo, segurar entrega o texto transcrito. Também ganhou botão “Cozinhar com a Aloy” no meu app de receitas, que abre a conversa já na receita certa.</p>
<p>A agenda entrou pelo mesmo caminho do trabalho real: pedir pra marcar compromisso com lembrete na antecedência que eu disser, gravado no calendário do Android, que sincroniza com o Google sem login novo. Detalhe que só o uso real ensina: sem a antecedência na minha fala, ela <strong>pergunta</strong> — porque na prova real o modelo copiou “1 minuto” de uma conversa antiga e quase marcou lembrete errado com toda a confiança do mundo. Agora, antecedência que não foi dita neste turno não é aceita. Modelo confiante não é modelo certo.</p>
<p>O aviso do compromisso chega em três camadas: notificação sempre, voz pelo assistente do launcher e fala dela quando o serviço está ativo — sem rede e sem abrir conversa, respeitando o silencioso. E a palavra de ativação no celular roda local, com serviço em primeiro plano e botão de parar sempre visível. Áudio só passa pelo detector no aparelho.</p>

<h2>Um cérebro, vários corpos</h2>
<p>No fim, a arquitetura que emergiu é simples de explicar: o mesmo cérebro, compilado pra cada aparelho, declarando ao modelo só as ferramentas que aquele aparelho consegue executar. PC faz coisa de PC, celular faz coisa de celular, e a conversa é a mesma.</p>
<p>Faltava ela mexer nos meus outros aplicativos — estudos, treino, finanças. Isso virou o próximo devlog, e a solução foi um catálogo. <strong>Press start.</strong></p>`,
}
