// Efeitos de texto da página (carregado pelo main.js depois dos cards):
// - títulos: cada palavra sobe da própria máscara, em sequência;
// - índices em mono ("02 Processo", "01 / 05"): letras embaralham e assentam;
// - frase do Sobre: as palavras acendem conforme a rolagem;
// - parágrafos e blocos: aparecem em sequência quando entram na tela.
// Sem JS ou com movimento reduzido nada disso roda e o texto fica parado e visível.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('anima');

  // envolve cada palavra em .pal > span (aria-hidden) e deixa o texto inteiro para leitor de tela
  function quebrar(el) {
    const texto = el.textContent.trim().replace(/\s+/g, ' ');
    let i = 0;
    const andar = no => {
      for (const n of [...no.childNodes]) {
        if (n.nodeType === 1) { andar(n); continue; }
        if (n.nodeType !== 3) continue;
        const frag = document.createDocumentFragment();
        for (const parte of n.textContent.split(/(\s+)/)) {
          if (!parte) continue;
          if (/^\s+$/.test(parte)) { frag.append(' '); continue; }
          const pal = document.createElement('span');
          pal.className = 'pal';
          pal.setAttribute('aria-hidden', 'true');
          const s = document.createElement('span');
          s.textContent = parte;
          s.style.setProperty('--i', i++);
          pal.append(s);
          frag.append(pal);
        }
        n.replaceWith(frag);
      }
    };
    andar(el);
    const sr = Object.assign(document.createElement('span'), { className: 'sr-only', textContent: texto });
    el.append(sr);
    return el;
  }

  const CARACTERES = '0123456789abcdefghijklmnopqrstuvwxyz/_—·';
  function embaralhar(el) {
    const nos = [];
    const coletar = no => no.childNodes.forEach(n => n.nodeType === 3 ? n.textContent.trim() && nos.push([n, n.textContent]) : coletar(n));
    coletar(el);
    const total = nos.reduce((s, [, t]) => s + t.length, 0);
    const inicio = performance.now(), dur = 700;
    const passo = agora => {
      const resolvidos = Math.floor(Math.min((agora - inicio) / dur, 1) * total);
      let k = 0;
      for (const [n, t] of nos) {
        n.textContent = [...t].map(c => (k++ < resolvidos || c === ' ') ? c : CARACTERES[Math.random() * CARACTERES.length | 0]).join('');
      }
      if (resolvidos < total) setTimeout(() => requestAnimationFrame(passo), 40);
    };
    requestAnimationFrame(passo);
  }

  // quem entra na tela ganha .visto (uma vez só)
  const io = new IntersectionObserver(entradas => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      e.target.classList.add('visto');
      if (e.target.dataset.embaralha !== undefined) embaralhar(e.target);
    }
  }, { threshold: .2, rootMargin: '0px 0px -8% 0px' });
  const observar = el => io.observe(el);

  document.querySelectorAll('.secao-cab h2, .agendar-cab h2, .card-sistema h3, .etapas h3').forEach(el => observar(quebrar(el)));

  document.querySelectorAll('.indice, .card-topo span:last-child').forEach(el => { el.dataset.embaralha = ''; observar(el); });

  // blocos que surgem; dentro do mesmo grupo, um depois do outro
  const grupos = [
    '.secao-cab > p:not(.indice)', '.agendar-cab > p:not(.indice)',
    '.card-topo', '.antes-depois span', '.experimentar',
    '.sobre-texto > *', '.agenda-painel', '.carimbo',
  ];
  for (const sel of grupos) document.querySelectorAll(sel).forEach((el, i, todos) => {
    const irmaos = [...todos].filter(x => x.parentElement === el.parentElement);
    el.style.setProperty('--d', `${120 + irmaos.indexOf(el) * 90}ms`);
    el.classList.add('surge');
    observar(el);
  });

  // etapas do processo: as quatro colunas entram uma depois da outra
  document.querySelectorAll('.etapas li').forEach((li, i) => {
    li.style.setProperty('--o', `${i * 140}ms`);
    observar(li);
    const p = li.querySelector('p');
    p.style.setProperty('--d', `${i * 140 + 260}ms`);
    p.classList.add('surge');
    observar(p);
  });

  // frase do Sobre: acende palavra por palavra com a rolagem
  const frase = document.querySelector('.sobre-frase');
  if (frase) {
    quebrar(frase).classList.add('acende');
    const pals = frase.querySelectorAll('.pal > span');
    let pendente = false;
    const atualizar = () => {
      pendente = false;
      const r = frase.getBoundingClientRect();
      const p = (innerHeight * .85 - r.top) / (r.height + innerHeight * .3);
      const k = Math.round(Math.max(0, Math.min(1, p)) * pals.length);
      pals.forEach((s, i) => s.classList.toggle('on', i < k));
    };
    addEventListener('scroll', () => { if (!pendente) { pendente = true; requestAnimationFrame(atualizar); } }, { passive: true });
    atualizar();
  }
}
