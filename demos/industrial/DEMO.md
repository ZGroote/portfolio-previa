# Manutenção Industrial · demo do portfólio

Abra http://localhost:8765/demos/industrial/. A primeira tela é o Dashboard Geral do gestor. O seletor no cabeçalho troca entre operador, mecânico, supervisor e gestor no mesmo aparelho simulado. Recarregar a página restaura as fixtures.

## Origem e adaptações

- `app.js` e os chunks contêm as telas React reais de `src/app/{operador,mecanico,supervisor,gestor}`, o `AppShell` e os componentes de `src/components`, além de utilitários e cache do produto. A fonte foi o checkout local de `manutencao-industrial`, no commit-base `247c8d2` com as alterações locais existentes.
- `app.css` vem de `globals.css` e das classes Tailwind das telas copiadas. A demo também respeita o movimento reduzido.
- `gerar.mjs` monta uma cópia temporária da camada de interface e gera um bundle estático usando TypeScript, Webpack distribuído pelo Next e Tailwind já instalados no produto. O bundle usa a interface original e um roteador de hash em vez do runtime de rotas do Next. O produto original fica intacto.
- `navigation.jsx` adapta os hooks e links de navegação, inclui a seleção de perfil e registra `demoAoIr`. As rotas, folhas de estilo, scripts e chunks funcionam sob um prefixo qualquer.
- `dados.js` atende à interface da API com máquinas, usuários, leituras, chamados e notificações fictícios em memória. Anexos são URLs locais de objetos do navegador. A autenticação é simulada e a tela de senha responde como indisponível na demonstração. Não há configuração do servidor, manifest ou service worker no bundle.
- `index.html` carrega a ponte do portfólio antes do app e bloqueia conexões de rede feitas pelo código. `qr.svg` é o QR fictício do Torno CNC 02. O leitor usa uma ação de demonstração sem pedir acesso à câmera. O painel de QR gera links para a própria demo.
- `capa.webp` e `capa-m.webp` são capturas do Dashboard Geral real em 1280 × 800 e 390 × 844.

## Regenerar e testar

Com o servidor estático já aberto na porta 8765, execute na raiz do portfólio com Node 24, Chrome e as dependências já instaladas no produto:

~~~powershell
$produto = 'C:/Users/respawn/.gemini/antigravity/scratch/Programa painho/manutencao-industrial'
node demos/industrial/gerar.mjs $produto
node demos/industrial/testar.cjs $produto
~~~

O teste usa Chrome headless via Playwright. Ele serve a demo no navegador sob um prefixo de repositório simulado, verifica as mensagens da ponte, os quatro perfis e o fluxo de atendimento, registra as requisições e atualiza as capas pela URL local real.

## Tour

1. dica: "Escaneie o QR de demonstração para abrir a ficha do torno." · rota: "#/operador/scan?context=info" · acao: "maquina-aberta"
2. dica: "Digite 1256 no horímetro e registre a leitura." · rota: "#/operador/horimetro/torno-02" · acao: "horimetro-salvo"
3. dica: "Descreva o problema do torno, informe o horímetro e envie a solicitação." · rota: "#/operador/request?machineId=torno-02" · acao: "chamado-aberto"
4. dica: "Na fila do mecânico, toque em Aprovar e depois em Fila Automática para encaminhar o chamado." · rota: "#/mecanico/pending" · acao: "chamado-recebido"
