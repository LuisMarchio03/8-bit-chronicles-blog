import type { Post } from "@/lib/posts"

export const post: Post = {
  id: "devlog02-agent-workspace-assinaturas",
  title: "DevLog #02 – Agent Workspace: funcionar com assinatura é ler o contrato antes de prometer",
  category: "DevLog",
  description:
    "DevLog #02 do Agent Workspace. Depois do zero mock, eu pedi: quero que funcione com as assinaturas também. A frase é simples; a realidade não. ChatGPT e Claude têm regras opostas para isso — e a feature só existiu depois de ler a documentação oficial dos dois.",
  author: "Luís Gabriel Marchió Batista",
  date: "2026-12-23",
  tags: ["agent-workspace", "devlog", "mcp", "chatgpt", "claude-code", "oauth"],
  coverImage: "/images/agent-workspace-configuracoes.png",
  series: "agent-workspace", // requer adicionar o slug em lib/posts.ts e lib/series.ts
  content: `<p>Fala, pessoal, tudo certo? No <a href="/post/devlog01-agent-workspace-zero-mock">devlog anterior</a> eu contei como o Agent Workspace nasceu e como a regra do <strong>zero mock</strong> refez o produto. Aí eu fiz o pedido que parecia óbvio: <strong>"eu quero que funcione com as assinaturas também"</strong>.</p>
<p>Faz sentido, né? Muita gente — eu incluso — já paga ChatGPT Plus ou Claude Pro. Obrigar essa pessoa a criar uma conta de API separada, com billing separado, só pra testar meu app é fricção que mata adoção. Se ela já tem a assinatura, o app deveria usar a assinatura.</p>
<p>O problema: <strong>assinatura não é chave de API</strong>. E os dois provedores tratam esse assunto de formas opostas. Antes de escrever qualquer código, fomos ler a documentação oficial dos dois. Foi a melhor decisão do dia.</p>

<h2>ChatGPT: existe caminho oficial</h2>
<p>A OpenAI tem um programa chamado <strong>Sign in with ChatGPT</strong> com uso do plano: apps <strong>open-source, locais ou self-hosted</strong> podem deixar o usuário autorizar o uso da assinatura Plus/Pro dentro do app. O fluxo é OAuth de verdade — o usuário autoriza na tela oficial da OpenAI, o app recebe tokens próprios e as requisições <strong>contam contra os limites do plano</strong> dele. Sem colar token, sem gambiarra.</p>
<p>Tem um limite importante, e ele está declarado na tela do app e no README: <strong>produto pago e hospedado para terceiros exige parceria com a OpenAI</strong>. Ou seja, para uso próprio e self-hosted, o caminho é oficial e limpo. Para virar SaaS comercial cobrando assinatura usando o plano do usuário, a conversa é outra — e eu prefiro saber disso agora do que depois de vender.</p>
<p>Implementado do jeito que a documentação manda: autorização oficial, validação do token de identidade, escopo de uso do plano conferido na resposta — se o escopo não vier, a conexão existe mas o uso do plano fica <strong>desativado com erro claro</strong>, nada de fingir que funcionou. Os modelos listados são os da conta real, e os erros de limite do plano voltam traduzidos, com link pra tela de uso.</p>

<h2>Claude: o caminho óbvio é proibido</h2>
<p>Com a Anthropic, a leitura foi o oposto. Os termos <strong>proíbem</strong> desenvolvedores terceiros de oferecer login do Claude.ai dentro do próprio app e de rotear requisições usando as credenciais de assinatura do usuário. Coletar, guardar ou intermediar token de assinatura do Claude é exatamente o tipo de coisa que derruba conta — a do usuário e a minha.</p>
<p>Existe, porém, um caminho legítimo e documentado: executar o <strong>binário oficial do Claude Code, sem modificação</strong>, logado no host com a assinatura do próprio usuário. O app nunca pede, nunca vê e nunca guarda credencial nenhuma do Claude. Ele só chama a ferramenta oficial, do mesmo jeito que eu chamo no meu terminal.</p>
<p>Isso impõe limites reais, e todos estão declarados na interface em vez de escondidos:</p>
<ul>
<li><strong>O login é do host.</strong> Num servidor compartilhado, todos os workspaces usam o mesmo login do Claude Code. Multiusuário de verdade exige um ambiente isolado por usuário, cada um com seu login.</li>
<li><strong>Ferramenta MCP sensível não roda nesse modo.</strong> No meu runtime, ação sensível pausa e espera aprovação humana. Dentro do Claude Code eu não tenho como garantir essa pausa do meu jeito — então, em vez de fingir uma aprovação que não existe, essas ferramentas ficam <strong>fora</strong> desse modo, com aviso explícito na execução.</li>
<li><strong>Sem binário, sem promessa.</strong> A tela de configurações mostra o estado real do host: binário encontrado ou não, versão, login ativo ou não, e a instrução certa para cada caso.</li>
</ul>

<h2>O resultado: 4 fontes, nenhum token colado</h2>
<p>No fim, cada agente do workspace escolhe uma de <strong>quatro fontes de inferência</strong>:</p>
<ul>
<li><strong>OpenAI — chave de API (BYOK)</strong>, validada ao vivo no provedor;</li>
<li><strong>Anthropic — chave de API (BYOK)</strong>, idem;</li>
<li><strong>ChatGPT — assinatura</strong>, pelo Sign in with ChatGPT oficial, consumindo os limites do plano;</li>
<li><strong>Claude Code — assinatura no host</strong>, executando o binário oficial logado.</li>
</ul>
<p>Execução por assinatura registra os tokens reais e custo <code>null</code> com o rótulo <strong>"uso do plano"</strong> — porque não há custo em dólar pra inventar. E o teto de gasto mensal continua valendo só onde ele faz sentido: no BYOK.</p>

<h2>A lição</h2>
<blockquote><p>Feature que depende do contrato de outro produto começa lendo o contrato, não escrevendo código.</p></blockquote>
<p>Se eu tivesse simplesmente "feito funcionar" do jeito rápido — pedindo pro usuário colar o token da assinatura num campo do app — eu teria construído exatamente a coisa que a Anthropic proíbe e que a OpenAI só permite dentro das regras dela. Teria funcionado na demo e virado problema na primeira conta banida.</p>
<p>Honestidade de limite também é feature: o usuário sabe, antes de conectar qualquer coisa, o que cada fonte permite, o que ela custa e onde ela para. Isso combina com a regra do devlog anterior — <strong>nada fingido, nem a aprovação, nem o custo, nem o contrato</strong>.</p>
<p>No próximo e último devlog dessa primeira temporada: eu rejeitei o design duas vezes, aprendi que produto não é peça da minha marca pessoal, e deixei o app pronto pra produção. <strong>Press start.</strong></p>`,
}
