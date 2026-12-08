# Rovya Stickers · demonstração

`index.html` e `admin.html` vieram de `C:/Users/respawn/Desktop/sessão sa/rovya-stickers/`. A visão do cliente continua sendo uma página independente da Área da Rovya. O CSS e a estrutura das duas páginas são do produto. O favicon vem da mesma origem. As 19 figurinhas em `stickers/rovya/` são o pacote público da Rovya (`pacote_publico('rovya')`, em 2026-11-29): as 10 iniciais do produto e as 9 que a Sabrina cadastrou pelo admin. As 9 cadastradas foram reduzidas para 800 px de largura. Ela autorizou o uso.

## Adaptações

- `memoria.js` substitui Supabase e `sessao-crm.js`, com pacotes, categorias, figurinhas e arquivos em memória. A área da agência abre direto e mantém o formulário de PNG. O botão de amostra preenche o campo original para permitir a demonstração sem arquivo próprio.
- O botão **Ver app** abre a página original de cliente dentro de um diálogo da agência. O link gerado abre o pacote por `BroadcastChannel` na mesma origem e no mesmo navegador, enquanto a aba da agência estiver aberta. Recarregar a agência reinicia os dados.
- O botão de amostra usa `stickers/rovya/rovya-logo.png`. A cópia depende da permissão de clipboard do navegador. O manifest, a sessão compartilhada e os recursos exclusivos de instalação foram retirados.
- A ponte recebe `#admin` e `#cliente`. O quarto evento é repassado pela agência quando a cópia acontece dentro da prévia.

## Semelhança e validação

`difflib.SequenceMatcher(None, original.splitlines(), demo.splitlines(), autojunk=False).ratio()`, por arquivo e sem normalizar conteúdo além das quebras de linha.

| Arquivo | Semelhança |
| --- | ---: |
| `index.html` | 89,91% |
| `admin.html` | 82,11% |

Chrome headless e CDP em iframe de 390 px. Criação do pacote, inclusão pelo formulário, cópia do link, abertura em outra aba e cópia do PNG na prévia foram verificadas. A política de conteúdo permite conexões apenas com a origem local e blobs. Google Fonts é a única dependência externa de recursos.

## Passos

O portfólio mostra só o app do cliente, que é o que o cliente da Rovya recebe. O link "Agência" fica escondido, como no oficial para quem não tem login no CRM. A área da agência (`admin.html`) continua funcionando, mas fica fora do passo a passo.

1. dica: "Toque em Black Friday para ver as figurinhas da campanha." · acao: "categoria-filtrada"
2. dica: "Toque numa figurinha para copiá-la. Depois é só colar no story." · acao: "figurinha-copiada"
3. dica: "Abra Como usar para ver o passo a passo no Instagram." · acao: "ajuda-aberta"

## Como atualizar

Copie novamente `index.html` e `admin.html` dos arquivos originais e reaplique apenas as adaptações acima. Preserve `memoria.js`, `stickers/rovya/` e as chamadas da ponte. Para atualizar as figurinhas, leia de novo o pacote público e refaça a lista em `memoria.js`. Use o original só como fonte de leitura.

## Como regenerar as capas

Com o servidor estático do portfólio aberto, capture o `index.html` da demo no Chrome headless em 1280×800 e 390×844, com escala 1 e sem animações. Aguarde `document.fonts.ready` e a renderização da página. Converta os PNGs para WebP com Pillow, começando pela qualidade 86 e reduzindo apenas se necessário para os limites de 150.000 e 100.000 bytes. Salve em `capa.webp` e `capa-m.webp`.
