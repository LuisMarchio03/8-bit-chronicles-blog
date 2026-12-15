import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "devlog29-aloy-voz-invisivel-espera-local",
  title: "DevLog #29 – Aloy: Voz invisível, espera local e plano B",
  category: "DevLog",
  description:
    "DevLog #29 da Aloy. A v3 escuta a palavra de ativação só no próprio PC — nenhuma conexão, nenhum áudio, nenhuma cota enquanto espera, provado medindo as conexões. Conversa que fecha em 20 segundos, Gemini Live com reserva gratuita e voz local, e segurança em três níveis porque prompt não é cerca.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-11-13",
  tags: ["aloy", "voz", "rust", "privacidade", "gemini", "wake-word"],
  series: "aloy",
  content: `<p>Fala, pessoal, tudo certo? Se a v3 da Aloy é invisível, a voz é o produto inteiro. Este devlog é sobre como ela escuta, como ela conversa e o que acontece quando o serviço de voz cai — com uma regra que eu não negocio: <strong>microfone esperando não vai pra nuvem</strong>.</p>

<h2>Três estados, sem confusão</h2>
<p>A conversa da v3 tem três estados distintos, iguais na barra, no ícone e no código:</p>
<ul>
<li><strong>Espera local:</strong> o app roda e o microfone só alimenta o detector da palavra “Aloy”, no próprio PC. Nenhuma conexão com serviço de voz, nenhum áudio enviado, nenhuma cota gasta. Detector na nuvem é proibido — sem detector local, ela segue pelo atalho e pelo ícone, e diz isso no log.</li>
<li><strong>Conversa ativa:</strong> a palavra, o atalho ou o comando abrem a conversa. Posso seguir falando sem chamar de novo, como uma chamada. Depois de 20 segundos sem fala minha e sem operação rodando, ela fecha a conexão e volta pra espera. Não fecha o app, não corta resposta tocando, não interrompe ferramenta rodando nem confirmação esperando.</li>
<li><strong>Microfone pausado:</strong> estado separado, com ícone próprio. Pausada, ela não ouve nem a palavra de ativação, até eu retomar.</li>
</ul>
<p>E a espera local não é promessa de README: eu provei medindo as conexões abertas do processo. Na espera e pausada, <strong>zero conexão</strong> com o serviço de voz. Durante a conversa, uma. Depois que fecha, some. O log registra a cada minuto quantas conexões estão vivas e quanto áudio foi enviado. Privacidade que não dá pra medir é só marketing.</p>

<h2>Voz principal e voz de reserva</h2>
<p>Rodar voz e modelo inteiramente no PC foi descartado cedo: não entrega a qualidade nem a velocidade que uma conversa pede. A voz principal é o <strong>Gemini Live</strong>, modelo de voz pra voz com interrupção natural e chamada de ferramentas — as ferramentas rodam no cérebro, no meu PC. Na prova curta, a sessão abria em menos de um segundo e a primeira resposta falada vinha em pouco mais de um.</p>
<p>Mas plano gratuito tem cota, e cota acaba. Assistente que fica muda no meio do pedido quebra a regra número um da v3: ser usada todo dia. Então a conversa tem <strong>plano B</strong>:</p>
<ul>
<li>Se o Gemini estiver sem cota ou fora do ar, a <strong>mesma conversa continua</strong> por uma reserva gratuita: o fim da minha fala é detectado no PC, a transcrição e o raciocínio vão pra um provedor com plano free de verdade, com as <strong>mesmas ferramentas</strong> declaradas, e a resposta sai por uma <strong>voz neural local em português</strong>, rodando no próprio PC.</li>
<li>Na próxima conversa, tenta o principal de novo. A reserva é pra não ficar muda, não pra substituir.</li>
<li><strong>Só plano gratuito, nunca cobrança.</strong> A reserva só liga depois de eu confirmar que a conta está no free, sem forma de pagamento. Cota esgotada é erro tratado com aviso e horário de liberação — nunca contorno com outra chave ou outro modelo pra fugir do limite.</li>
<li>Confirmação não muda na reserva: quem decide se a minha fala foi um “pode fazer” é o cérebro, nunca o modelo.</li>
</ul>
<p>A reserva é mais lenta e não aceita falar por cima. Tudo bem. Plano B bom não é o que empata com o plano A — é o que mantém o serviço de pé quando o A cai.</p>

<h2>Segurança em três níveis</h2>
<p>Voz no PC inteiro significa alcance no PC inteiro. E aí mora o perigo: o modelo pode ser enganado por conteúdo que ele lê — uma página, um e-mail com instrução escondida — e qualquer pessoa ou TV perto do PC pode dizer “Aloy”. A frase que resume o desenho:</p>
<blockquote><p>Prompt não é cerca.</p></blockquote>
<p>Então o nível de cada ferramenta é <strong>fixo no código</strong>, nunca decidido pelo modelo:</p>
<ul>
<li><strong>Livre:</strong> consultar, pesquisar, abrir app ou link, volume, mídia, luz, lembrete. Executa e informa na barra.</li>
<li><strong>Confirmar:</strong> enviar mensagem, apagar ou mover arquivo, digitar em outro app, mudar configuração. A barra mostra o que vai fazer e espera meu “pode fazer” — por voz ou clique, só pra aquela ação, naquele aparelho, por uns 15 segundos. Qualquer outra fala cancela.</li>
<li><strong>Nunca:</strong> comando de terminal livre, pagamento, compra. Não existe como ferramenta. O que não existe não pode ser invocado por prompt nenhum.</li>
</ul>
<p>Tem uma exceção desenhada com cuidado: pedido que nenhuma ferramenta cobre pode ser delegado a um agente de código, sempre no nível confirmar, com a tarefa mostrada na barra antes. O resultado volta falado em até três frases, sem cortar a conversa. E toda ação fica registrada com horário, aparelho de origem e quem confirmou.</p>

<h2>Estados que dá pra ver</h2>
<p>Invisível não pode significar misteriosa. Os estados são únicos em todo aparelho — desligada, sem conexão, pronta, ouvindo, pensando, falando, esperando você, feito, falhou — com ícone permanente mudando conforme o estado e uma barra no rodapé que sobe quando ela ativa, mostra o que entendeu em tempo real, diz o que está fazendo e some sozinha no fim. A única tela de verdade é a de configuração.</p>
<p>É o oposto das versões anteriores, que tinham painel pra tudo. A v3 aposta que assistente boa é a que você esquece que existe — até chamar. <strong>Press start.</strong></p>`,
}
