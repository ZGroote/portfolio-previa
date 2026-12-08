# Site Rovya · demonstração

`index.html`, `agendar.html`, `assistente.js` e `telemetria.js` são cópias adaptadas dos arquivos de mesmo nome em `C:/Users/respawn/Desktop/sessão sa/site/`. O CSS, a estrutura e as interações do método, da vitrine, da troca de tema, do calendário e da assistente vêm do produto.

## Adaptações

- A Sabrina autorizou o uso da imagem dela (2026-11-29): as fotos, os vídeos do corredor, o nome e o avatar são os originais. A assinatura, o favicon, a marca e as peças da vitrine também vêm de `img/` do original.
- `memoria.js` disponibiliza horários fictícios em Brasília e registra reservas e contatos na própria página. A confirmação exibe **reservado (demonstração)** e explica que nenhum convite foi enviado. O download de calendário usa a reserva fictícia. O bloqueio de links externos exibe um aviso local.
- `telemetria.js` mantém a lógica de captura e usa uma fila de lotes em memória, sem envio remoto. Preferências e identificadores locais recebem o prefixo `demo-site-rovya-`. O HTML não registra service worker nem carrega manifest.
- A ponte navega para a agenda e de volta para as âncoras da página institucional por caminhos relativos. As ações são emitidas ao clicar na CTA, abrir uma etapa e confirmar de fato a reserva em memória.

## Semelhança e validação

`difflib.SequenceMatcher(None, original.splitlines(), demo.splitlines(), autojunk=False).ratio()`, por arquivo e sem normalizar conteúdo além das quebras de linha.

| Arquivo | Semelhança |
| --- | ---: |
| `index.html` | 96,78% |
| `agendar.html` | 96,36% |
| `assistente.js` | 89,55% |
| `telemetria.js` | 94,19% |

Chrome headless e CDP em iframe de 390 px. Abertura do método, navegação pela CTA, escolha de horário, envio e confirmação da reserva foram verificadas. A CSP bloqueia conexões externas. As folhas de estilo e fontes do Google Fonts continuam permitidas.

## Passos

1. dica: "Assista à entrada, role até o Método e abra Entender para ver como a Rovya começa o trabalho." · sem rota (abre no topo; qualquer rolagem pula o vídeo de entrada) · acao: "servico-aberto"
2. dica: "Toque em Quero posicionar minha marca para abrir a agenda." · rota: "#topo" · acao: "cta-principal"
3. dica: "Escolha um dia e um horário. Preencha dados fictícios e confirme a conversa." · rota: "agendar.html" · acao: "horario-reservado"

## Como atualizar

Copie os quatro arquivos de texto do original e reaplique apenas as adaptações acima. Preserve `memoria.js` e os textos que avisam que o contato e a reserva são simulados. Use o original só como fonte de leitura.

## Como regenerar as capas

Com o servidor estático do portfólio aberto, capture o `index.html` da demo no Chrome headless em 1280×800 e 390×844, com escala 1 e sem animações. Aguarde `document.fonts.ready` e a renderização da página. Converta os PNGs para WebP com Pillow, começando pela qualidade 86 e reduzindo apenas se necessário para os limites de 150.000 e 100.000 bytes. Salve em `capa.webp` e `capa-m.webp`.
