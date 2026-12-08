# Contrato das demos

As réplicas antigas (`replicas/<slug>/`) eram imitações e saem. Cada sistema do portfólio passa a ser uma **demo do próprio produto**:
- o mesmo código, a mesma interface e o mesmo comportamento do sistema real;
- **sem login** (o visitante já entra como um usuário de demonstração);
- **sem backend real** (dados fictícios em memória);
- adaptada só no necessário para ser exibida.

O portfólio abre a demo num `<iframe>` dentro do overlay. O passo a passo lateral conversa com ela por `postMessage`, via `demos/ponte.js`.

## Entrega

```
demos/<slug>/
├── index.html   ← abre direto no estado de demonstração (já "logado")
├── ...          ← arquivos do app (HTML/CSS/JS estáticos; build pronto se o produto tiver build)
├── capa.webp    ← print real da tela principal da demo, 1280×800, ≤ 150 KB (vira o card)
├── capa-m.webp  ← print no celular, 390×844, ≤ 100 KB
└── DEMO.md      ← o que foi mudado em relação ao produto, de onde veio cada arquivo, como regenerar
```

Precisa rodar em `http://localhost:8765/demos/<slug>/` (servidor estático já no ar, não inicie outro), sem etapa de build no portfólio. Use só caminhos relativos: o site vai para `<usuario>.github.io/<repo>/`.

## Regras

1. **Fidelidade.** É o produto, não uma imitação:
   - Copie os arquivos reais (ou o resultado do build) e mude o mínimo.
   - Não redesenhe, não simplifique telas e não troque textos de interface.
   - Telas que dependem de serviços externos (Google Agenda, Drive, pagamento, e-mail) continuam visíveis, mas respondem com dados fictícios ou com um aviso discreto "indisponível na demonstração".
2. **Sem login.** Pule a tela de login e entre direto como um usuário fictício com o perfil que mostra mais coisa. Se o produto tem perfis (ex.: operador/mecânico/gestor), deixe trocar de perfil por um seletor visível, mas não por formulário de senha.
3. **Zero dados reais.** Não copie seeds, dumps, `.sql`, planilhas, fotos, nomes, e-mails, telefones, valores nem documentos de clientes. Escreva fixtures fictícias novas, com nomes brasileiros comuns ("Padaria Bom Grão", "Marina Alves") e valores redondos. A marca do produto pode aparecer.
4. **Zero chamadas para o backend real.**
   - Nenhuma requisição para Supabase, Firebase/Firestore, APIs próprias, analytics ou telemetria do produto.
   - Troque o cliente de dados por um falso em memória com a mesma interface. O CRM já tem esse padrão em `testes/mock.py` / `_mock.html`.
   - Escritas funcionam na memória: o visitante cria, move e edita, e ao recarregar volta ao estado inicial.
   - CDN de bibliotecas e Google Fonts podem ficar.
   - Confira no DevTools/CDP que nenhuma requisição sai para domínio do produto.
5. **Mesma origem do portfólio, então nada global:**
   - **Não registre service worker** (ele tomaria o portfólio inteiro).
   - `localStorage`/`sessionStorage` só com prefixo `demo-<slug>-`. Prefira guardar estado em memória.
   - Remova o manifest de PWA, a não ser que seja parte do que está sendo mostrado.
6. **Ponte com o portfólio:**
   - Inclua `<script src="../ponte.js"></script>` antes dos scripts do app.
   - Instrumente de 3 a 4 ações-chave com `demoAcao('nome')`, chamado no ponto do código onde a ação acontece de verdade (ex.: depois de mover o lead).
   - Se o app tiver rotas, registre `demoAoIr(rota => ...)` para o portfólio poder levar o visitante a uma tela. Rota por hash funciona sozinha.
7. **Celular.** Se o produto tem layout mobile, ele precisa funcionar num iframe de 375–390 px de largura. Produto que é de celular fica como no celular; o portfólio põe a moldura.
8. **Tamanho.**
   - Até ~15 MB por demo, exceto o Conecta, que pode chegar a ~60 MB.
   - Nenhum arquivo acima de 50 MB (limite do GitHub).
   - O disco tem pouco espaço livre: não duplique `node_modules`.
9. **Não quebre o produto original.**
   - Se precisar mexer no código-fonte para gerar a demo (ex.: um modo demo no build), faça numa branch ou cópia `demo-portfolio`.
   - Nunca mexa na branch principal e nunca faça deploy nem commit no repositório do produto sem o usuário pedir.
   - Escreva no portfólio **somente** em `demos/<slug>/`.

## O que devolver ao maestro

Ao terminar, rode `maestri ask "Claude Code" "<resumo>"` com:
- tamanho da pasta;
- o que mudou em relação ao produto;
- como confirmou que não há requisição para fora;
- e a lista dos passos do passo a passo, no formato

```
1. dica: "Arraste a Padaria Bom Grão para Proposta." · rota: "#/funil" · acao: "lead-movido"
```

A dica fala com dono de empresa, sem jargão.
