# Parque das Laranjeiras no portfólio

A demo usa o visualizador publicado do Conecta Imóveis 3D. Ela abre direto na maquete, com as três torres e a seleção de unidades do Parque das Laranjeiras. As imagens e máscaras originais cobrem as plantas Canto e Meio e as respectivas variantes espelhadas, tal como no produto.

## Arquivos e origem

Os caminhos abaixo partem do repositório `imobiliaria/`. O candidato `laranjeiras-demo-20261105` serviu de referência para o comportamento comercial. O candidato posterior `laranjeiras-sem-faixa-20261105` remove a faixa superior de demonstração e é a base da interface entregue.

| Arquivos deste diretório | Origem |
| --- | --- |
| `index.html` | `publicacao/laranjeiras-sem-faixa-20261105/release/candidato-ZooI8S/payload/laranjeiras/index.html` |
| `viewer.js`, módulos de interface, bundles e chunks carregados | `publicacao/laranjeiras-sem-faixa-20261105/release/candidato-ZooI8S/laranjeiras/` |
| HTMLs dos renderizadores, folha do horário solar, fachada, cadastro técnico, plantas, geometria do interior e móveis preparados | `publicacao/laranjeiras-mapa-20261101-v2/payload/laranjeiras/` |
| Manifesto de luz e atlas RGBM das 14h para Meio | `publicacao/laranjeiras-acabamento-20261105/release/candidato-3sOkgM/payload/laranjeiras/interiores/meio/luz-horario/` |
| Sondas de iluminação, verificadas com o SHA-256 declarado no manifesto | Publicação `laranjeiras-mapa-20261101-v2` ou fonte `experimentos/laranjeiras-2026-10-30/site/`, conforme o hash |
| `comercial.json`, `contato-publico.json`, `vagas.json`, `transfers.js` | Fixtures e adaptação locais |
| `capa.webp`, `capa-m.webp` | Capturas da demo em execução |

## Adaptação

- Mantém os renderizadores do produto e usa o módulo publicado `viewer.js` para aplicar os pontos de integração diretamente no código legível. As requisições leem somente arquivos estáticos locais. A política de conteúdo também restringe conexões e frames à mesma origem.
- O estoque comercial, os valores e o contato são fictícios. O CTA do WhatsApp mantém a aparência e a mensagem com o apartamento; abre a simulação local de envio.
- O Tour 3D e a Planta 3D funcionam na tipologia **Meio**, às **14h**. As demais tipologias e horas permanecem acessíveis na interface com aviso discreto. O horário da fachada continua ajustável. O mapa do entorno exibe aviso de disponibilidade no produto completo.
- O produto carrega os assets diretamente pelo navegador, sem service worker. Preferências do visualizador usam o prefixo `demo-conecta-`.
- O contrato do iframe está em `../ponte.js`. As rotas são `maquete`, `ficha`, `planta` e `contato`. Para um passo pulado que exija apartamento, a ponte escolhe um exemplo disponível da tipologia Meio.

## Regeneração

1. Em uma cópia de trabalho, restaure os arquivos da tabela a partir das publicações indicadas. Preserve as modificações locais em `index.html`, `viewer.js`, `experiencia-compra.js`, nos HTMLs dos renderizadores, no prefixo de armazenamento do módulo de orientação e no bundle do interior.
2. Para o Tour, copie o runtime e a biblioteca compartilhados, o registro de Meio e seus arquivos `unit`, `runtimeScene` e `compact`. Em `interiores/melhorias/catalogo.json` use os modelos listados em `delivery.typologies.meio.assetIds`, os pacotes de imagem dessa tipologia, os HDRs preparados e a tabela de cor. Os arquivos preparados já vêm da publicação.
3. Em `interiores/meio/luz-horario/manifest.json` retenha as chaves das 14h e seus atlas e sondas. O arquivo auxiliar de referência noturna continua necessário à mistura interna do renderizador, embora o usuário veja apenas a luz das 14h.
4. Na raiz do portfólio, rode `python demos/conecta/verificar.py` com o servidor existente em `http://localhost:8765`, Chrome, Playwright e Pillow. O teste captura o exterior após o carregamento do atlas no desktop e em iframe de 390 px, grava e limita as capas WebP e falha se registrar respostas HTTP de erro ou requisições externas.
