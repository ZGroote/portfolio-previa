# Contrato das réplicas

Cada sistema do portfólio é uma **réplica viva**: uma versão pequena e interativa do sistema real, com dados fictícios. A moldura do site (`js/overlay.js`) cuida de abrir, fechar, animar e conduzir o tour. A réplica cuida só do que acontece **dentro** dela.

Exemplo completo e funcionando: `replicas/_teste/` (abra `http://localhost:8765/?sistema=_teste`). **Copie a estrutura dele.**

## Arquivos

```
replicas/<slug>/
├── index.js    ← módulo ES (obrigatório)
├── style.css   ← estilos (obrigatório; a moldura carrega sozinha)
└── assets/     ← opcional: SVG/WebP pequenos
```

- **Sem build e sem npm.** HTML, CSS e JS puros em módulo ES.
- Biblioteca externa só via `import` de CDN com versão fixa. Exemplo: `https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js`, a mesma versão que o hero usa, para aproveitar o cache.
- **Orçamento:** no máximo 150 KB somando `index.js`, `style.css` e `assets/` (sem contar a CDN).

## O que o `index.js` exporta

```js
// 3 ou 4 passos do tour. A dica é o que aparece no painel lateral; fale com o dono de empresa, sem jargão.
export const passos = [
  { dica: 'Toque em "Novo pedido" para registrar um pedido.' },
  { dica: 'Arraste o pedido para "Feito" (ou use o botão "Mover para Feito").' },
  { dica: 'Toque em "Salvar" e veja o histórico atualizar.' },
];

// Vitrine: animação em loop que roda dentro do card fechado. Só enfeite, sem interação.
// el = <div class="vitrine"> (16:10, ~360–640px de largura). Deve parar de gastar CPU em pause().
export function vitrine(el, { mobile }) {
  return { play() {}, pause() {}, destroy() {} };
}

// Sistema aberto. el = palco (ocupa a área grande do overlay; recebe as classes "replica replica-<slug>").
// tour.concluir() avisa que o visitante fez a ação do passo atual: a moldura avança sozinha.
export function abrir(el, { mobile, tour }) {
  return {
    irPara(n) {},   // a moldura chama ao entrar em cada passo (0..passos.length). n === passos.length = tela final.
                    // Deixe o sistema no estado certo do passo n e destaque o alvo da ação.
                    // Precisa funcionar em qualquer ordem, porque o visitante usa Voltar, Pular e "Ver de novo".
    destroy() {},   // remova listeners globais, timers, requestAnimationFrame e WebGL
  };
}
```

## Regras

1. **Dados 100% fictícios.** Nenhum nome, e-mail, telefone, valor, foto ou documento real de cliente, nem da Sabrina ou da Rovya. Invente nomes brasileiros comuns ("Marina Alves", "Padaria Bom Grão") e valores redondos. A **marca** Rovya (nome, cores e layout) pode aparecer.
2. **Fidelidade de layout.** Copie o visual do sistema real (cores, fontes, espaçamentos, componentes) a partir do código-fonte indicado na tarefa. É a prova do portfólio, então tem que parecer o sistema de verdade.
3. **CSS isolado.** Todo seletor começa com `.replica-<slug>` (ex.: `.replica-crm-rovya .funil {}`). Nunca estilize `body`, `html`, `:root` ou tags soltas. Nunca use as variáveis da moldura (`--color-*`, `--space-*`, `--font-*`…): a réplica **não muda com o tema** do site. Declare cores e fontes próprias no elemento raiz da réplica, incluindo `font-family`, `color` e `background`.
   Não use nomes de classe da moldura, que colidem: `label`, `btn`, `btn-ghost`, `lead`, `muted`, `selo`, `tags`, `wrap`, `secao`, `vitrine`, `antes-depois`, `card-sistema` e qualquer `sis-*`. Prefira prefixar (`crm-card`, `ind-botao`).
4. **Nada global.** Sem `document.body.append`, sem `localStorage`, sem `fetch` para APIs e sem `alert`/`confirm`. Tudo fica dentro do `el`. Fontes do sistema original podem vir do Google Fonts via `@import` no `style.css`.
5. **Duas versões, desktop e celular.**
   - **Desktop:** o palco tem ~800–1300 × 500–800px.
   - **Celular** (`mobile: true`, tela < 640px): o palco tem ~375 × 450–600px. Mostre a **versão mobile** do sistema real.
   - **Sistemas que já são de celular** (industrial, figurinhas): no desktop, desenhe-os dentro de uma moldura de celular centralizada.
   - O palco rola (`overflow: auto`) se precisar, mas evite.
6. **Acessibilidade.**
   - Tudo que é clicável é `<button>` ou `<a>`.
   - **Todo gesto de arrastar tem alternativa por botão**, visível ou que apareça no foco: "Mover para Proposta".
   - Alvos de toque com no mínimo 44px no celular.
   - Imagens decorativas com `alt=""` ou `aria-hidden`.
   - Contraste AA no texto da réplica.
7. **Movimento.** Respeite `matchMedia('(prefers-reduced-motion: reduce)')`: vitrine parada num quadro bonito e sem transições longas.
8. **Destaque do passo.** No `irPara(n)`, marque o alvo da ação com uma classe (ex.: `.alvo`), com pulso suave ou contorno, para o visitante saber onde tocar. Quando ele fizer a ação certa, chame `tour.concluir()`. Ações erradas não quebram nada, só não avançam.
9. **Performance.** Nada de trabalho contínuo fora do necessário. Na vitrine, `pause()` para tudo. WebGL só no Conecta, com `pixelRatio` ≤ 1,5 no celular.

## Como testar

1. Servidor local já rodando em `http://localhost:8765/`.
2. Abra `http://localhost:8765/?sistema=<slug>` e confira:
   - o tour inteiro avança fazendo as ações;
   - Voltar, Pular e "Ver de novo" deixam o estado certo;
   - Esc fecha;
   - o card da vitrine anima no Início.
3. Teste também com a janela estreita (< 640px) e no teclado (Tab, Enter, Espaço).
4. Os 3 temas (Planta, Neon, Arcade) **não** podem alterar nada dentro da réplica.
