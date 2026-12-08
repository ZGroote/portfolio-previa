(function (global) {
  'use strict';

  var MODELOS = [
    { id: 'couro', nome: 'Couro (foto)' },
    { id: 'bordo-cartoes', nome: 'Bordô cartões' },
    { id: 'bordo-frases', nome: 'Bordô frases' }
  ];

  var EXEMPLOS = {
    couro: {
      modelo: 'couro',
      slug: 'couro-original',
      legenda: 'Antes de alguém conversar com você, essa pessoa já formou uma opinião.\n\nEla olhou o seu perfil.\nReparou no tempo que você levou para responder.\nSentiu o cuidado — ou a falta dele — nos detalhes.\nPercebeu se quem atendeu tinha segurança no que dizia.\n\nNada disso aparece na proposta.\nMas tudo isso pesa na decisão.\n\nPor isso, na Rovya, posicionamento não começa no feed.\nComeça em entender cada ponto de contato da sua empresa — e fazer todos eles contarem a mesma história.\n\nPorque o seu valor não precisa ser explicado o tempo todo.\nEle precisa ser percebido.\n\nAgora me conta: qual desses pontos a sua empresa mais precisa cuidar hoje? 👇\n\nROVYA Creative | Tudo comunica.\n\n#posicionamentodemarca #rovyacreative #comunicaçãoestratégica',
      marca: {
        nome: 'ROVYA',
        complemento: 'CREATIVE',
        lacre: 'R'
      },
      abertura: {
        nome: 'Sabrina Amorim · Posicionamento de marca',
        titulo: 'Antes da primeira conversa,',
        destaque: 'o cliente já decidiu.',
        kicker: 'Tudo comunica'
      },
      percepcao: {
        titulo: 'O que ele percebeu antes de você falar?',
        itens: [
          'O seu perfil.',
          'O tempo da resposta.',
          'O cuidado com o detalhe.'
        ],
        destaque: 'A segurança de quem atende.'
      },
      fechamento: {
        titulo: 'Posicionamento é fazer\no seu valor',
        destaque: 'ser percebido antes\nde ser explicado.',
        assinatura: 'Entender antes de criar.'
      }
    },
    'bordo-cartoes': {
      modelo: 'bordo-cartoes',
      slug: 'bordo-cartoes-original',
      abertura: {
        chapeu: 'Tudo comunica',
        titulo: 'Seu atendimento',
        destaque: 'também publica.',
        apoio: 'Todos os dias. Sem legenda. Sem filtro.'
      },
      cartao: {
        chapeu: 'O que ele está postando sobre você?',
        linhas: [
          '— uma resposta seca.',
          '— um orçamento confuso.',
          '— um prazo que escorregou.',
          '— um “te retorno” que não voltou.'
        ]
      },
      fechamento: {
        titulo: 'Posicionamento\né quando',
        destaque: 'tudo conta a\nmesma história.',
        tarja: 'do feed ao atendimento.',
        selo: 'ENTENDER ANTES DE CRIAR.'
      },
      legenda: 'Seu Instagram não é o único lugar onde a sua marca publica.\n\nO atendimento publica.\nO orçamento publica.\nO prazo cumprido — ou não — publica.\nAquele "te retorno amã" que ficou sem resposta também.\n\nE o cliente lê tudo.\nSem legenda, sem filtro, sem segunda chance de primeira impressão.\n\nNão adianta um feed impecável se, na conversa, a marca conta outra história.\n\nPosicionamento é quando tudo fala a mesma língua: o que você mostra, o que você diz e a experiência que você entrega.\n\nNa Rovya, a gente começa justamente por aí: entendendo onde essa história se desencontra.\n\nMe conta: qual desses "posts" a sua empresa já publicou sem querer? 👀\n\nROVYA Creative | Tudo comunica.\n\n#posicionamentodemarca #rovyacreative #experienciadocliente'
    },
    'bordo-frases': {
      modelo: 'bordo-frases',
      slug: 'cabelo-em-pe',
      legenda: 'Tem frase que eu escuto e já sei: a conversa vai ser longa. 😅\n\n“Posicionamento é só ter um feed bonito.”\nO feed é a vitrine. Se a experiência lá dentro é confusa, a vitrine não segura ninguém.\n\n“Eu só preciso de uma logo nova.”\nÀs vezes precisa. Mas antes de trocar a identidade, a gente busca a raiz — porque nem todo problema de comunicação começa no visual.\n\n“Meu produto é bom. Ele se vende sozinho.”\nO mercado não compra o que você entrega. Compra o que percebe.\n\n“Meu cliente é todo mundo.”\nQuem tenta falar com todo mundo acaba não sendo lembrado por ninguém.\n\n“Posicionamento é coisa de empresa grande.”\nToda empresa já é percebida de algum jeito. A pergunta é se isso acontece por escolha ou por acaso.\n\nPosicionamento não é o que você diz sobre a sua marca.\nÉ o que o cliente percebe em cada contato com ela.\n\nEntender antes de criar. Organizar antes de comunicar. Posicionar para ser percebido.\n\nMe conta nos comentários: qual dessas você já ouviu — ou já disse? 👇\n\nROVYA Creative | Tudo comunica.\n\n#posicionamentodemarca #rovyacreative #estrategiademarca #branding',
      capa: {
        chapeu: 'Posicionamento de marca',
        titulo: '5 frases',
        subtitulo: 'que eu escuto e que\nme deixam',
        destaque: 'de cabelo em pé.',
        apoio: 'Salva pra não dizer nenhuma delas.'
      },
      rotulo_frase: 'Frase {n} de {total}',
      frases: [
        {
          linhas: [
            '“Posicionamento é só',
            'ter um feed bonito.”'
          ],
          resposta: 'Feed bonito não sustenta\numa experiência confusa.'
        },
        {
          linhas: [
            '“Eu só preciso de',
            'uma logo nova.”'
          ],
          resposta: 'Antes de trocar a logo,\na gente busca a raiz.'
        },
        {
          linhas: [
            '“Meu produto é bom.',
            'Ele se vende sozinho.”'
          ],
          resposta: 'Ninguém compra o que\nvocê entrega. Compra\no que percebe.'
        },
        {
          linhas: [
            '“Meu cliente é',
            'todo mundo.”'
          ],
          resposta: 'Quem fala com todo mundo\nnão é lembrado\npor ninguém.'
        },
        {
          linhas: [
            '“Posicionamento é coisa',
            'de empresa grande.”'
          ],
          resposta: 'Toda empresa é percebida.\nA questão é: por escolha\nou por acaso?'
        }
      ],
      fechamento: {
        chapeu: 'Tudo comunica',
        titulo: 'Posicionamento não é\no que você diz.',
        destaque: 'É o que o cliente\npercebe.',
        tarja: 'qual dessas você já ouviu?',
        selo: 'ENTENDER ANTES DE CRIAR.'
      }
    }
  };

  // Fix typo in bordo-cartoes example legenda to match exact file content
  EXEMPLOS['bordo-cartoes'].legenda = EXEMPLOS['bordo-cartoes'].legenda.replace('"te retorno amã"', '"te retorno amanhã"');

  var SLUG_RESERVADOS = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/;
  var estadoPorElemento = new WeakMap();

  function resolverElemento(el) {
    var alvo = typeof el === 'string' ? document.querySelector(el) : el;
    if (!alvo || typeof alvo.appendChild !== 'function') {
      throw new Error('Elemento do formulário não encontrado.');
    }
    return alvo;
  }

  function gerarSlug(texto) {
    var base = String(texto || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 100)
      .replace(/-+$/g, '');
    if (!base || SLUG_RESERVADOS.test(base)) {
      base = (base ? base + '-reel' : 'reel').slice(0, 100);
    }
    return base;
  }

  function validarSlug(slug) {
    if (slug.length > 100 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || SLUG_RESERVADOS.test(slug)) {
      throw new Error('Slug inválido: use até 100 caracteres com letras minúsculas, números e hífens.');
    }
    return slug;
  }

  function el(tag, classe, texto) {
    var no = document.createElement(tag);
    if (classe) no.className = classe;
    if (texto !== undefined) no.textContent = texto;
    return no;
  }

  function atualizarContador(input, contador, limite) {
    var tam = input.value.length;
    if (limite) {
      contador.textContent = tam + ' / ' + limite;
      contador.classList.toggle('fabrica-excedeu', tam > limite);
    } else {
      contador.textContent = String(tam);
    }
  }

  function criarCampoTexto(cfg) {
    var wrap = el('div', 'fabrica-campo');
    var cab = el('div', 'fabrica-campo-cab');
    var label = el('label', 'fabrica-label', cfg.label);
    var contador = el('span', 'fabrica-contador');

    var input;
    if (cfg.multiline) {
      input = el('textarea', 'fabrica-input');
      input.rows = cfg.rows || 3;
    } else {
      input = el('input', 'fabrica-input');
      input.type = 'text';
    }

    if (cfg.maxLength) input.maxLength = cfg.maxLength;
    input.placeholder = cfg.placeholder || '';
    input.value = cfg.valor != null ? String(cfg.valor) : '';

    var id = 'fabrica-' + Math.random().toString(36).slice(2, 9);
    input.id = id;
    label.htmlFor = id;

    input.addEventListener('input', function () {
      atualizarContador(input, contador, cfg.limite);
    });
    atualizarContador(input, contador, cfg.limite);

    cab.appendChild(label);
    cab.appendChild(contador);
    wrap.appendChild(cab);
    wrap.appendChild(input);

    return {
      el: wrap,
      input: input,
      ler: function () {
        return input.value;
      }
    };
  }

  function criarSecao(titulo) {
    var sec = el('fieldset', 'fabrica-secao');
    sec.appendChild(el('legend', 'fabrica-secao-titulo', titulo));
    return sec;
  }

  function criarListaTextos(cfg) {
    var wrap = el('div', 'fabrica-lista');
    var cab = el('div', 'fabrica-lista-cab');
    cab.appendChild(el('span', 'fabrica-label', cfg.label));

    var btnAdd = el('button', 'fabrica-btn-add', '+');
    btnAdd.type = 'button';
    btnAdd.title = cfg.tituloAdd || 'Adicionar item';
    btnAdd.setAttribute('aria-label', cfg.tituloAdd || 'Adicionar item');
    cab.appendChild(btnAdd);

    var itensEl = el('div', 'fabrica-lista-itens');
    wrap.appendChild(cab);
    wrap.appendChild(itensEl);

    var linhas = [];

    function atualizarBotoes() {
      var unico = linhas.length <= 1;
      for (var i = 0; i < linhas.length; i++) {
        linhas[i].btnRem.disabled = unico;
      }
    }

    function adicionarLinha(valor, placeholder, focar) {
      var linhaEl = el('div', 'fabrica-lista-linha');
      var input = el('input', 'fabrica-input');
      input.type = 'text';
      input.value = valor != null ? String(valor) : '';
      input.placeholder = placeholder || cfg.placeholderPadrao || '';

      var contador = el('span', 'fabrica-contador');
      input.addEventListener('input', function () {
        atualizarContador(input, contador, cfg.limite);
      });
      atualizarContador(input, contador, cfg.limite);

      var btnRem = el('button', 'fabrica-btn-rem', '−');
      btnRem.type = 'button';
      btnRem.title = 'Remover';
      btnRem.setAttribute('aria-label', 'Remover');

      var item = { el: linhaEl, input: input, btnRem: btnRem };
      btnRem.addEventListener('click', function () {
        if (linhas.length <= 1) return;
        var idx = linhas.indexOf(item);
        if (idx !== -1) {
          linhas.splice(idx, 1);
          itensEl.removeChild(linhaEl);
          atualizarBotoes();
        }
      });

      linhaEl.appendChild(input);
      linhaEl.appendChild(contador);
      linhaEl.appendChild(btnRem);
      itensEl.appendChild(linhaEl);
      linhas.push(item);
      atualizarBotoes();
      if (focar) input.focus();
    }

    btnAdd.addEventListener('click', function () {
      var ph = (cfg.placeholders && cfg.placeholders[linhas.length]) || cfg.placeholderPadrao || '';
      adicionarLinha('', ph, true);
    });

    var iniciais = cfg.valores;
    if (iniciais && iniciais.length) {
      for (var i = 0; i < iniciais.length; i++) {
        var ph = (cfg.placeholders && cfg.placeholders[i]) || cfg.placeholderPadrao || '';
        adicionarLinha(iniciais[i], ph, false);
      }
    } else {
      var qtd = cfg.placeholders && cfg.placeholders.length ? cfg.placeholders.length : 1;
      for (var j = 0; j < qtd; j++) {
        adicionarLinha('', (cfg.placeholders && cfg.placeholders[j]) || cfg.placeholderPadrao || '', false);
      }
    }

    return {
      el: wrap,
      ler: function () {
        return linhas.map(function (l) {
          return l.input.value;
        });
      }
    };
  }

  function criarListaFrases(cfg) {
    var wrap = el('div', 'fabrica-lista-frases');
    var cab = el('div', 'fabrica-lista-cab');
    cab.appendChild(el('span', 'fabrica-label', 'Frases'));

    var btnAdd = el('button', 'fabrica-btn-add', '+');
    btnAdd.type = 'button';
    btnAdd.title = 'Adicionar frase';
    btnAdd.setAttribute('aria-label', 'Adicionar frase');
    cab.appendChild(btnAdd);

    var itensEl = el('div', 'fabrica-frases-itens');
    wrap.appendChild(cab);
    wrap.appendChild(itensEl);

    var cards = [];

    function renumerar() {
      var unica = cards.length <= 1;
      for (var i = 0; i < cards.length; i++) {
        cards[i].tituloEl.textContent = 'Frase ' + (i + 1) + ' de ' + cards.length;
        cards[i].btnRem.disabled = unica;
      }
    }

    function adicionarFrase(fraseValor, fraseEx, focar) {
      var card = el('div', 'fabrica-frase-card');
      var cardCab = el('div', 'fabrica-frase-cab');
      var tituloEl = el('strong', 'fabrica-frase-titulo');
      var btnRem = el('button', 'fabrica-btn-rem', '−');
      btnRem.type = 'button';
      btnRem.title = 'Remover frase';
      btnRem.setAttribute('aria-label', 'Remover frase');

      cardCab.appendChild(tituloEl);
      cardCab.appendChild(btnRem);
      card.appendChild(cardCab);

      var ex = fraseEx || EXEMPLOS['bordo-frases'].frases[0];
      var linhasCtrl = criarListaTextos({
        label: 'Linhas da frase',
        valores: fraseValor ? fraseValor.linhas : null,
        placeholders: ex.linhas,
        placeholderPadrao: 'Linha da frase',
        limite: 26,
        tituloAdd: 'Adicionar linha'
      });
      card.appendChild(linhasCtrl.el);

      var respCtrl = criarCampoTexto({
        label: 'Resposta',
        valor: fraseValor ? fraseValor.resposta : null,
        placeholder: ex.resposta,
        limite: 90,
        multiline: true,
        rows: 3
      });
      card.appendChild(respCtrl.el);

      var item = {
        el: card,
        tituloEl: tituloEl,
        btnRem: btnRem,
        linhas: linhasCtrl,
        resposta: respCtrl
      };

      btnRem.addEventListener('click', function () {
        if (cards.length <= 1) return;
        var idx = cards.indexOf(item);
        if (idx !== -1) {
          cards.splice(idx, 1);
          itensEl.removeChild(card);
          renumerar();
        }
      });

      itensEl.appendChild(card);
      cards.push(item);
      renumerar();
      if (focar) {
        var primeiroInput = card.querySelector('input, textarea');
        if (primeiroInput) primeiroInput.focus();
      }
    }

    btnAdd.addEventListener('click', function () {
      var ex = EXEMPLOS['bordo-frases'].frases[cards.length] || EXEMPLOS['bordo-frases'].frases[0];
      adicionarFrase(null, ex, true);
    });

    var iniciais = cfg.valores;
    var exFrases = EXEMPLOS['bordo-frases'].frases;
    if (iniciais && iniciais.length) {
      for (var i = 0; i < iniciais.length; i++) {
        adicionarFrase(iniciais[i], exFrases[i] || exFrases[0], false);
      }
    } else {
      for (var j = 0; j < exFrases.length; j++) {
        adicionarFrase(null, exFrases[j], false);
      }
    }

    return {
      el: wrap,
      ler: function () {
        return cards.map(function (c) {
          return {
            linhas: c.linhas.ler(),
            resposta: c.resposta.ler()
          };
        });
      }
    };
  }

  function exigirTexto(valor, mensagem) {
    var texto = String(valor == null ? '' : valor);
    if (!texto.trim()) {
      throw new Error(mensagem);
    }
    return texto;
  }

  function montarCouro(root, ini) {
    var ex = EXEMPLOS.couro;
    var campos = {};

    var secMarca = criarSecao('Marca');
    campos.marcaNome = criarCampoTexto({ label: 'Nome', valor: ini && ini.marca && ini.marca.nome, placeholder: ex.marca.nome, limite: 12 });
    campos.marcaComplemento = criarCampoTexto({ label: 'Complemento', valor: ini && ini.marca && ini.marca.complemento, placeholder: ex.marca.complemento, limite: 20 });
    campos.marcaLacre = criarCampoTexto({ label: 'Lacre (1 caractere)', valor: ini && ini.marca && ini.marca.lacre, placeholder: ex.marca.lacre, limite: 1, maxLength: 1 });
    secMarca.appendChild(campos.marcaNome.el);
    secMarca.appendChild(campos.marcaComplemento.el);
    secMarca.appendChild(campos.marcaLacre.el);
    root.appendChild(secMarca);

    var secAbertura = criarSecao('Abertura (capa)');
    campos.aberturaNome = criarCampoTexto({ label: 'Nome / subtítulo', valor: ini && ini.abertura && ini.abertura.nome, placeholder: ex.abertura.nome, limite: 45 });
    campos.aberturaTitulo = criarCampoTexto({ label: 'Título da capa', valor: ini && ini.abertura && ini.abertura.titulo, placeholder: ex.abertura.titulo, limite: 50 });
    campos.aberturaDestaque = criarCampoTexto({ label: 'Destaque', valor: ini && ini.abertura && ini.abertura.destaque, placeholder: ex.abertura.destaque, limite: 55 });
    campos.aberturaKicker = criarCampoTexto({ label: 'Kicker', valor: ini && ini.abertura && ini.abertura.kicker, placeholder: ex.abertura.kicker, limite: 40 });
    secAbertura.appendChild(campos.aberturaNome.el);
    secAbertura.appendChild(campos.aberturaTitulo.el);
    secAbertura.appendChild(campos.aberturaDestaque.el);
    secAbertura.appendChild(campos.aberturaKicker.el);
    root.appendChild(secAbertura);

    var secPercepcao = criarSecao('Percepção');
    campos.percepcaoTitulo = criarCampoTexto({ label: 'Título', valor: ini && ini.percepcao && ini.percepcao.titulo, placeholder: ex.percepcao.titulo, limite: 50 });
    campos.percepcaoItens = criarListaTextos({
      label: 'Itens',
      valores: ini && ini.percepcao && ini.percepcao.itens,
      placeholders: ex.percepcao.itens,
      placeholderPadrao: 'Item de percepção',
      limite: 35,
      tituloAdd: 'Adicionar item'
    });
    campos.percepcaoDestaque = criarCampoTexto({ label: 'Destaque (itálico)', valor: ini && ini.percepcao && ini.percepcao.destaque, placeholder: ex.percepcao.destaque, limite: 40 });
    secPercepcao.appendChild(campos.percepcaoTitulo.el);
    secPercepcao.appendChild(campos.percepcaoItens.el);
    secPercepcao.appendChild(campos.percepcaoDestaque.el);
    root.appendChild(secPercepcao);

    var secFechamento = criarSecao('Fechamento');
    campos.fechamentoTitulo = criarCampoTexto({ label: 'Título', valor: ini && ini.fechamento && ini.fechamento.titulo, placeholder: ex.fechamento.titulo, limite: 55, multiline: true, rows: 2 });
    campos.fechamentoDestaque = criarCampoTexto({ label: 'Destaque', valor: ini && ini.fechamento && ini.fechamento.destaque, placeholder: ex.fechamento.destaque, limite: 60, multiline: true, rows: 2 });
    campos.fechamentoAssinatura = criarCampoTexto({ label: 'Assinatura', valor: ini && ini.fechamento && ini.fechamento.assinatura, placeholder: ex.fechamento.assinatura, limite: 35 });
    secFechamento.appendChild(campos.fechamentoTitulo.el);
    secFechamento.appendChild(campos.fechamentoDestaque.el);
    secFechamento.appendChild(campos.fechamentoAssinatura.el);
    root.appendChild(secFechamento);

    var secPub = criarSecao('Publicação');
    campos.slug = criarCampoTexto({ label: 'Slug (opcional, gerado do título)', valor: ini && ini.slug, placeholder: ex.slug, limite: 100 });
    campos.legenda = criarCampoTexto({ label: 'Legenda', valor: ini && ini.legenda, placeholder: ex.legenda, multiline: true, rows: 5 });
    secPub.appendChild(campos.slug.el);
    secPub.appendChild(campos.legenda.el);
    root.appendChild(secPub);

    return function lerCouro() {
      var tituloCapa = exigirTexto(campos.aberturaTitulo.ler(), 'Preencha o título da capa');
      var marcaNome = exigirTexto(campos.marcaNome.ler(), 'Preencha o nome da marca');
      var marcaComplemento = exigirTexto(campos.marcaComplemento.ler(), 'Preencha o complemento da marca');
      var marcaLacre = exigirTexto(campos.marcaLacre.ler(), 'Preencha o lacre da marca');
      if (marcaLacre.length !== 1) {
        throw new Error('O lacre da marca deve ter exatamente 1 caractere');
      }

      var aberturaNome = exigirTexto(campos.aberturaNome.ler(), 'Preencha o nome da abertura');
      var aberturaDestaque = exigirTexto(campos.aberturaDestaque.ler(), 'Preencha o destaque da abertura');
      var aberturaKicker = exigirTexto(campos.aberturaKicker.ler(), 'Preencha o kicker da abertura');

      var percepcaoTitulo = exigirTexto(campos.percepcaoTitulo.ler(), 'Preencha o título da percepção');
      var itensBrutos = campos.percepcaoItens.ler();
      if (!itensBrutos.length) {
        throw new Error('Adicione pelo menos um item na percepção');
      }
      var itens = itensBrutos.map(function (txt, idx) {
        return exigirTexto(txt, 'Preencha o item ' + (idx + 1) + ' da percepção');
      });
      var percepcaoDestaque = exigirTexto(campos.percepcaoDestaque.ler(), 'Preencha o destaque da percepção');

      var fechamentoTitulo = exigirTexto(campos.fechamentoTitulo.ler(), 'Preencha o título do fechamento');
      var fechamentoDestaque = exigirTexto(campos.fechamentoDestaque.ler(), 'Preencha o destaque do fechamento');
      var fechamentoAssinatura = exigirTexto(campos.fechamentoAssinatura.ler(), 'Preencha a assinatura do fechamento');

      var slugBruto = campos.slug.ler().trim();
      var slug = slugBruto ? validarSlug(slugBruto) : gerarSlug(tituloCapa);

      return {
        modelo: 'couro',
        slug: slug,
        legenda: campos.legenda.ler(),
        marca: {
          nome: marcaNome,
          complemento: marcaComplemento,
          lacre: marcaLacre
        },
        abertura: {
          nome: aberturaNome,
          titulo: tituloCapa,
          destaque: aberturaDestaque,
          kicker: aberturaKicker
        },
        percepcao: {
          titulo: percepcaoTitulo,
          itens: itens,
          destaque: percepcaoDestaque
        },
        fechamento: {
          titulo: fechamentoTitulo,
          destaque: fechamentoDestaque,
          assinatura: fechamentoAssinatura
        }
      };
    };
  }

  function montarBordoCartoes(root, ini) {
    var ex = EXEMPLOS['bordo-cartoes'];
    var campos = {};

    var secAbertura = criarSecao('Abertura (capa)');
    campos.aberturaChapeu = criarCampoTexto({ label: 'Chapéu', valor: ini && ini.abertura && ini.abertura.chapeu, placeholder: ex.abertura.chapeu, limite: 35 });
    campos.aberturaTitulo = criarCampoTexto({ label: 'Título da capa', valor: ini && ini.abertura && ini.abertura.titulo, placeholder: ex.abertura.titulo, limite: 35 });
    campos.aberturaDestaque = criarCampoTexto({ label: 'Destaque', valor: ini && ini.abertura && ini.abertura.destaque, placeholder: ex.abertura.destaque, limite: 35 });
    campos.aberturaApoio = criarCampoTexto({ label: 'Apoio', valor: ini && ini.abertura && ini.abertura.apoio, placeholder: ex.abertura.apoio, limite: 55 });
    secAbertura.appendChild(campos.aberturaChapeu.el);
    secAbertura.appendChild(campos.aberturaTitulo.el);
    secAbertura.appendChild(campos.aberturaDestaque.el);
    secAbertura.appendChild(campos.aberturaApoio.el);
    root.appendChild(secAbertura);

    var secCartao = criarSecao('Cartão');
    campos.cartaoChapeu = criarCampoTexto({ label: 'Chapéu', valor: ini && ini.cartao && ini.cartao.chapeu, placeholder: ex.cartao.chapeu, limite: 45 });
    campos.cartaoLinhas = criarListaTextos({
      label: 'Linhas',
      valores: ini && ini.cartao && ini.cartao.linhas,
      placeholders: ex.cartao.linhas,
      placeholderPadrao: 'Linha do cartão',
      limite: 32,
      tituloAdd: 'Adicionar linha'
    });
    secCartao.appendChild(campos.cartaoChapeu.el);
    secCartao.appendChild(campos.cartaoLinhas.el);
    root.appendChild(secCartao);

    var secFechamento = criarSecao('Fechamento');
    campos.fechamentoTitulo = criarCampoTexto({ label: 'Título', valor: ini && ini.fechamento && ini.fechamento.titulo, placeholder: ex.fechamento.titulo, limite: 45, multiline: true, rows: 2 });
    campos.fechamentoDestaque = criarCampoTexto({ label: 'Destaque', valor: ini && ini.fechamento && ini.fechamento.destaque, placeholder: ex.fechamento.destaque, limite: 45, multiline: true, rows: 2 });
    campos.fechamentoTarja = criarCampoTexto({ label: 'Tarja', valor: ini && ini.fechamento && ini.fechamento.tarja, placeholder: ex.fechamento.tarja, limite: 35 });
    campos.fechamentoSelo = criarCampoTexto({ label: 'Selo', valor: ini && ini.fechamento && ini.fechamento.selo, placeholder: ex.fechamento.selo, limite: 32 });
    secFechamento.appendChild(campos.fechamentoTitulo.el);
    secFechamento.appendChild(campos.fechamentoDestaque.el);
    secFechamento.appendChild(campos.fechamentoTarja.el);
    secFechamento.appendChild(campos.fechamentoSelo.el);
    root.appendChild(secFechamento);

    var secPub = criarSecao('Publicação');
    campos.slug = criarCampoTexto({ label: 'Slug (opcional, gerado do título)', valor: ini && ini.slug, placeholder: ex.slug, limite: 100 });
    campos.legenda = criarCampoTexto({ label: 'Legenda', valor: ini && ini.legenda, placeholder: ex.legenda, multiline: true, rows: 5 });
    secPub.appendChild(campos.slug.el);
    secPub.appendChild(campos.legenda.el);
    root.appendChild(secPub);

    return function lerBordoCartoes() {
      var tituloCapa = exigirTexto(campos.aberturaTitulo.ler(), 'Preencha o título da capa');
      var aberturaChapeu = exigirTexto(campos.aberturaChapeu.ler(), 'Preencha o chapéu da abertura');
      var aberturaDestaque = exigirTexto(campos.aberturaDestaque.ler(), 'Preencha o destaque da abertura');
      var aberturaApoio = exigirTexto(campos.aberturaApoio.ler(), 'Preencha o apoio da abertura');

      var cartaoChapeu = exigirTexto(campos.cartaoChapeu.ler(), 'Preencha o chapéu do cartão');
      var linhasBrutas = campos.cartaoLinhas.ler();
      if (!linhasBrutas.length) {
        throw new Error('Adicione pelo menos uma linha no cartão');
      }
      var linhas = linhasBrutas.map(function (txt, idx) {
        var v = exigirTexto(txt, 'Preencha a linha ' + (idx + 1) + ' do cartão');
        if (v.indexOf('\n') !== -1 || v.indexOf('\r') !== -1) {
          throw new Error('A linha ' + (idx + 1) + ' do cartão não pode conter quebra de linha');
        }
        return v;
      });

      var fechamentoTitulo = exigirTexto(campos.fechamentoTitulo.ler(), 'Preencha o título do fechamento');
      var fechamentoDestaque = exigirTexto(campos.fechamentoDestaque.ler(), 'Preencha o destaque do fechamento');
      var fechamentoTarja = exigirTexto(campos.fechamentoTarja.ler(), 'Preencha a tarja do fechamento');
      var fechamentoSelo = exigirTexto(campos.fechamentoSelo.ler(), 'Preencha o selo do fechamento');

      var slugBruto = campos.slug.ler().trim();
      var slug = slugBruto ? validarSlug(slugBruto) : gerarSlug(tituloCapa);

      return {
        modelo: 'bordo-cartoes',
        slug: slug,
        abertura: {
          chapeu: aberturaChapeu,
          titulo: tituloCapa,
          destaque: aberturaDestaque,
          apoio: aberturaApoio
        },
        cartao: {
          chapeu: cartaoChapeu,
          linhas: linhas
        },
        fechamento: {
          titulo: fechamentoTitulo,
          destaque: fechamentoDestaque,
          tarja: fechamentoTarja,
          selo: fechamentoSelo
        },
        legenda: campos.legenda.ler()
      };
    };
  }

  function montarBordoFrases(root, ini) {
    var ex = EXEMPLOS['bordo-frases'];
    var campos = {};

    var secCapa = criarSecao('Capa');
    campos.capaChapeu = criarCampoTexto({ label: 'Chapéu', valor: ini && ini.capa && ini.capa.chapeu, placeholder: ex.capa.chapeu, limite: 35 });
    campos.capaTitulo = criarCampoTexto({ label: 'Título da capa', valor: ini && ini.capa && ini.capa.titulo, placeholder: ex.capa.titulo, limite: 15 });
    campos.capaSubtitulo = criarCampoTexto({ label: 'Subtítulo', valor: ini && ini.capa && ini.capa.subtitulo, placeholder: ex.capa.subtitulo, limite: 60, multiline: true, rows: 2 });
    campos.capaDestaque = criarCampoTexto({ label: 'Destaque', valor: ini && ini.capa && ini.capa.destaque, placeholder: ex.capa.destaque, limite: 35 });
    campos.capaApoio = criarCampoTexto({ label: 'Apoio', valor: ini && ini.capa && ini.capa.apoio, placeholder: ex.capa.apoio, limite: 50 });
    secCapa.appendChild(campos.capaChapeu.el);
    secCapa.appendChild(campos.capaTitulo.el);
    secCapa.appendChild(campos.capaSubtitulo.el);
    secCapa.appendChild(campos.capaDestaque.el);
    secCapa.appendChild(campos.capaApoio.el);
    root.appendChild(secCapa);

    var secFrases = criarSecao('Frases');
    campos.rotuloFrase = criarCampoTexto({ label: 'Rótulo da frase (use {n} e {total})', valor: ini && ini.rotulo_frase, placeholder: ex.rotulo_frase, limite: 35 });
    campos.marca = criarCampoTexto({ label: 'Marca (opcional)', valor: ini && ini.marca, placeholder: 'SABRINA AMORIM | ROVYA CREATIVE', limite: 60 });
    campos.frases = criarListaFrases({ valores: ini && ini.frases });
    secFrases.appendChild(campos.rotuloFrase.el);
    secFrases.appendChild(campos.marca.el);
    secFrases.appendChild(campos.frases.el);
    root.appendChild(secFrases);

    var secFechamento = criarSecao('Fechamento');
    campos.fechamentoChapeu = criarCampoTexto({ label: 'Chapéu', valor: ini && ini.fechamento && ini.fechamento.chapeu, placeholder: ex.fechamento.chapeu, limite: 35 });
    campos.fechamentoTitulo = criarCampoTexto({ label: 'Título', valor: ini && ini.fechamento && ini.fechamento.titulo, placeholder: ex.fechamento.titulo, limite: 60, multiline: true, rows: 2 });
    campos.fechamentoDestaque = criarCampoTexto({ label: 'Destaque', valor: ini && ini.fechamento && ini.fechamento.destaque, placeholder: ex.fechamento.destaque, limite: 45, multiline: true, rows: 2 });
    campos.fechamentoTarja = criarCampoTexto({ label: 'Tarja', valor: ini && ini.fechamento && ini.fechamento.tarja, placeholder: ex.fechamento.tarja, limite: 35 });
    campos.fechamentoSelo = criarCampoTexto({ label: 'Selo', valor: ini && ini.fechamento && ini.fechamento.selo, placeholder: ex.fechamento.selo, limite: 32 });
    secFechamento.appendChild(campos.fechamentoChapeu.el);
    secFechamento.appendChild(campos.fechamentoTitulo.el);
    secFechamento.appendChild(campos.fechamentoDestaque.el);
    secFechamento.appendChild(campos.fechamentoTarja.el);
    secFechamento.appendChild(campos.fechamentoSelo.el);
    root.appendChild(secFechamento);

    var secPub = criarSecao('Publicação');
    campos.slug = criarCampoTexto({ label: 'Slug (opcional, gerado do título)', valor: ini && ini.slug, placeholder: ex.slug, limite: 100 });
    campos.legenda = criarCampoTexto({ label: 'Legenda', valor: ini && ini.legenda, placeholder: ex.legenda, multiline: true, rows: 5 });
    secPub.appendChild(campos.slug.el);
    secPub.appendChild(campos.legenda.el);
    root.appendChild(secPub);

    return function lerBordoFrases() {
      var tituloCapa = exigirTexto(campos.capaTitulo.ler(), 'Preencha o título da capa');
      var capaChapeu = exigirTexto(campos.capaChapeu.ler(), 'Preencha o chapéu da capa');
      var capaSubtitulo = exigirTexto(campos.capaSubtitulo.ler(), 'Preencha o subtítulo da capa');
      var capaDestaque = exigirTexto(campos.capaDestaque.ler(), 'Preencha o destaque da capa');
      var capaApoio = exigirTexto(campos.capaApoio.ler(), 'Preencha o apoio da capa');

      var rotuloFrase = exigirTexto(campos.rotuloFrase.ler(), 'Preencha o rótulo da frase');
      if (rotuloFrase.indexOf('{n}') === -1 || rotuloFrase.indexOf('{total}') === -1) {
        throw new Error('O rótulo da frase deve conter {n} e {total}');
      }

      var frasesBrutas = campos.frases.ler();
      if (!frasesBrutas.length) {
        throw new Error('Adicione pelo menos uma frase');
      }
      var frases = frasesBrutas.map(function (f, i) {
        if (!f.linhas.length) {
          throw new Error('Adicione pelo menos uma linha na frase ' + (i + 1));
        }
        var linhas = f.linhas.map(function (l, j) {
          return exigirTexto(l, 'Preencha a linha ' + (j + 1) + ' da frase ' + (i + 1));
        });
        var resposta = exigirTexto(f.resposta, 'Preencha a resposta da frase ' + (i + 1));
        return {
          linhas: linhas,
          resposta: resposta
        };
      });

      var fechamentoChapeu = exigirTexto(campos.fechamentoChapeu.ler(), 'Preencha o chapéu do fechamento');
      var fechamentoTitulo = exigirTexto(campos.fechamentoTitulo.ler(), 'Preencha o título do fechamento');
      var fechamentoDestaque = exigirTexto(campos.fechamentoDestaque.ler(), 'Preencha o destaque do fechamento');
      var fechamentoTarja = exigirTexto(campos.fechamentoTarja.ler(), 'Preencha a tarja do fechamento');
      var fechamentoSelo = exigirTexto(campos.fechamentoSelo.ler(), 'Preencha o selo do fechamento');

      var slugBruto = campos.slug.ler().trim();
      var slug = slugBruto ? validarSlug(slugBruto) : gerarSlug(tituloCapa);

      var resultado = {
        modelo: 'bordo-frases',
        slug: slug,
        legenda: campos.legenda.ler(),
        capa: {
          chapeu: capaChapeu,
          titulo: tituloCapa,
          subtitulo: capaSubtitulo,
          destaque: capaDestaque,
          apoio: capaApoio
        },
        rotulo_frase: rotuloFrase,
        frases: frases,
        fechamento: {
          chapeu: fechamentoChapeu,
          titulo: fechamentoTitulo,
          destaque: fechamentoDestaque,
          tarja: fechamentoTarja,
          selo: fechamentoSelo
        }
      };

      var marca = campos.marca.ler();
      if (marca.trim()) {
        resultado.marca = marca;
      }

      return resultado;
    };
  }

  var MONTADORES = {
    couro: montarCouro,
    'bordo-cartoes': montarBordoCartoes,
    'bordo-frases': montarBordoFrases
  };

  function montar(elemento, modeloId, roteiroInicial) {
    var alvo = resolverElemento(elemento);
    var montador = MONTADORES[modeloId];
    if (!montador) {
      throw new Error('Modelo desconhecido: ' + modeloId);
    }

    alvo.textContent = '';
    var raiz = el('div', 'fabrica-form');
    raiz.dataset.modelo = modeloId;
    var leitor = montador(raiz, roteiroInicial || null);
    alvo.appendChild(raiz);

    estadoPorElemento.set(alvo, {
      modeloId: modeloId,
      ler: leitor
    });
  }

  function ler(elemento) {
    var alvo = resolverElemento(elemento);
    var estado = estadoPorElemento.get(alvo);
    if (!estado) {
      throw new Error('Formulário ainda não foi montado neste elemento.');
    }
    return estado.ler();
  }

  global.FabricaForm = {
    modelos: MODELOS.map(function (m) {
      return { id: m.id, nome: m.nome };
    }),
    montar: montar,
    ler: ler
  };
})(window);
