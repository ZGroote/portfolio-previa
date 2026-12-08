// Sistema aberto: <dialog> modal (foco preso, Esc, resto da página inerte) que nasce do card
// com recorte (clip-path) estilo Unifokal, + motor do tour guiado. Contrato: replicas/CONTRATO.md.
import { buscar, carregar } from '../replicas/index.js';

const root = document.documentElement;
const css = n => getComputedStyle(root).getPropertyValue(n).trim();
const ms = n => parseFloat(css(n)) || 0;
const mobile = () => matchMedia('(max-width: 639px)').matches;

const dlg = document.createElement('dialog');
dlg.className = 'sis';
dlg.setAttribute('aria-labelledby', 'sis-titulo');
dlg.innerHTML = `
  <div class="sis-fundo"></div>
  <div class="sis-janela">
    <span class="sis-cota sis-cota-h" aria-hidden="true"><b>escala 1:1</b></span>
    <span class="sis-cota sis-cota-v" aria-hidden="true"></span>
    <header class="sis-topo">
      <div><p class="label" id="sis-setor"></p><h2 id="sis-titulo"></h2></div>
      <button type="button" class="sis-fechar" aria-label="Fechar sistema">✕</button>
    </header>
    <div class="sis-palco"></div>
    <aside class="sis-tour" aria-label="Passo a passo">
      <div class="sis-progresso" aria-hidden="true"></div>
      <div class="sis-tour-texto" aria-live="polite"></div>
      <div class="sis-tour-acoes"></div>
    </aside>
  </div>`;
document.body.append(dlg);
const $ = s => dlg.querySelector(s);
const janela = $('.sis-janela'), palco = $('.sis-palco');

let atual = null; // { s, mod, inst, passo, origem, empurrou }

/* ---------- Tour ---------- */
function renderTour() {
  const { s, mod, passo } = atual;
  const total = mod?.passos?.length ?? 0;
  const fim = passo >= total;
  $('.sis-progresso').innerHTML = Array.from({ length: total }, (_, i) => `<i class="${i < passo ? 'feito' : i === passo ? 'agora' : ''}"></i>`).join('');
  $('.sis-tour-texto').innerHTML = fim
    ? `<p class="label">Pronto</p>
       <p class="antes-depois"><span><b>Antes</b>${s.antes}</span><span><b>Depois</b>${s.depois}</span></p>`
    : `<p class="label">Passo ${passo + 1} de ${total}</p><p class="sis-dica">${mod.passos[passo].dica}</p>`;
  $('.sis-tour-acoes').innerHTML = fim
    ? `<button type="button" class="btn" data-acao="quero">Quero um sistema assim</button>
       <button type="button" class="btn btn-ghost" data-acao="denovo">Ver de novo</button>`
    : `<button type="button" class="btn btn-ghost" data-acao="voltar" ${passo === 0 ? 'disabled' : ''}>Voltar</button>
       <button type="button" class="btn btn-ghost" data-acao="pular">${passo === total - 1 ? 'Concluir' : 'Pular'}</button>`;
}
function irPara(n) {
  atual.passo = Math.max(0, Math.min(n, atual.mod.passos.length));
  renderTour();
  atual.inst?.irPara?.(atual.passo);
}
$('.sis-tour-acoes').addEventListener('click', e => {
  const a = e.target.closest('[data-acao]')?.dataset.acao;
  if (a === 'voltar') irPara(atual.passo - 1);
  if (a === 'pular') irPara(atual.passo + 1);
  if (a === 'denovo') irPara(0);
  if (a === 'quero') quero();
});

// "Quero um sistema assim": fecha, rola até a agenda e deixa o contexto pra mensagem (tarefa 10 lê)
function quero() {
  const texto = `Quero algo parecido com o ${atual.s.nome}${atual.s.cliente ? ` (${atual.s.cliente})` : ''}.`;
  try { sessionStorage.setItem('contexto-agenda', texto); } catch {}
  dispatchEvent(new CustomEvent('contexto-agenda', { detail: texto }));
  fechar().then(() => document.getElementById('agendar')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
}

/* ---------- Animação de abrir/fechar ---------- */
function recorteDe(el) {
  const j = janela.getBoundingClientRect();
  let r = el?.getBoundingClientRect();
  const visivel = r && r.bottom > 0 && r.top < innerHeight && r.width > 0;
  if (!visivel) { const w = j.width * .3, h = j.height * .3; r = { top: j.top + (j.height - h) / 2, left: j.left + (j.width - w) / 2, width: w, height: h }; }
  const raio = css('--border-radius-md') || '0';
  return `inset(${r.top - j.top}px ${j.right - (r.left + r.width)}px ${j.bottom - (r.top + r.height)}px ${r.left - j.left}px round ${raio})`;
}
function animar(abrindo) {
  const estilo = css('--expand-style') || 'unfold';
  const dur = ms('--duration-expand');
  const easing = css('--easing-expand') || 'ease-out';
  const dir = abrindo ? 'normal' : 'reverse';
  const anims = [];
  const card = atual.origem?.querySelector('.vitrine') || atual.origem;
  anims.push($('.sis-fundo').animate({ opacity: [0, 1] }, { duration: dur, direction: dir, fill: 'both' }));
  if (estilo === 'fade' || !dur) {
    anims.push(janela.animate({ opacity: [0, 1] }, { duration: Math.max(dur, 1), direction: dir, fill: 'both' }));
  } else {
    anims.push(janela.animate({ clipPath: [recorteDe(card), 'inset(0px 0px 0px 0px round 0px)'] }, { duration: dur, easing, direction: dir, fill: 'both' }));
    if (estilo === 'unfold') {
      // folha se desdobrando: linhas de cota correm pelas bordas
      for (const [el, eixo] of [[$('.sis-cota-h'), 'scaleX'], [$('.sis-cota-v'), 'scaleY']])
        anims.push(el.animate([{ transform: `${eixo}(0)`, opacity: 1 }, { transform: `${eixo}(1)`, opacity: 1, offset: .75 }, { transform: `${eixo}(1)`, opacity: 0 }], { duration: dur * 1.6, easing: 'ease-out', direction: dir, fill: 'both' }));
    }
  }
  anims.push(janela.querySelector('.sis-topo').animate({ opacity: [0, 1] }, { duration: dur * .6, delay: abrindo ? dur * .5 : 0, direction: dir, fill: 'both' }));
  return Promise.all(anims.map(a => a.finished)).then(() => anims.forEach(a => a.cancel()));
}

/* ---------- Abrir / fechar ---------- */
async function abrir(slug, origem, { empurrar = true } = {}) {
  const s = buscar(slug);
  if (!s || atual) return;
  atual = { s, mod: null, inst: null, passo: 0, origem: origem || document.querySelector(`[data-sistema="${slug}"]`), empurrou: false };
  $('#sis-titulo').textContent = s.nome + (s.cliente ? ` · ${s.cliente}` : '');
  $('#sis-setor').textContent = s.setor;
  palco.className = 'sis-palco';
  palco.innerHTML = '<p class="sis-carregando label">Carregando sistema…</p>';
  $('.sis-tour-texto').innerHTML = ''; $('.sis-tour-acoes').innerHTML = ''; $('.sis-progresso').innerHTML = '';
  dlg.showModal();
  if (empurrar) { history.pushState({ sistema: slug }, '', `?sistema=${slug}${location.hash}`); atual.empurrou = true; }
  const anim = animar(true);
  try {
    const [mod] = await Promise.all([carregar(slug), anim]);
    if (!atual || atual.s !== s) return;
    atual.mod = mod;
    palco.innerHTML = '';
    palco.classList.add('replica', `replica-${slug}`);
    atual.inst = mod.abrir(palco, { mobile: mobile(), tour: { concluir: i => { if (atual && (i ?? atual.passo) === atual.passo) irPara(atual.passo + 1); } } });
    irPara(0);
  } catch (e) {
    console.warn('[sistema]', slug, e);
    palco.innerHTML = '<p class="sis-carregando">Este sistema ainda está sendo montado. Volte em breve.</p>';
  }
}

let fechando = null;
function fechar({ doHistorico = false } = {}) {
  if (!atual) return Promise.resolve();
  // fechou pelo ✕/Esc/fora: desfaz o pushState pelo próprio histórico; o popstate faz o fechamento de verdade
  if (atual.empurrou && !doHistorico) {
    atual.empurrou = false;
    const pronto = new Promise(r => addEventListener('sistema-fechado', r, { once: true }));
    history.back();
    return pronto;
  }
  if (fechando) return fechando;
  if (!atual.empurrou && new URLSearchParams(location.search).has('sistema')) history.replaceState(null, '', location.pathname + location.hash);
  const { inst, origem } = atual;
  fechando = animar(false).finally(() => {
    try { inst?.destroy?.(); } catch (e) { console.warn(e); }
    palco.innerHTML = '';
    dlg.close();
    atual = null; fechando = null;
    origem?.focus({ preventScroll: true });
    dispatchEvent(new Event('sistema-fechado'));
  });
  return fechando;
}

$('.sis-fechar').addEventListener('click', () => fechar());
dlg.addEventListener('cancel', e => { e.preventDefault(); fechar(); });
$('.sis-fundo').addEventListener('click', () => fechar());
addEventListener('popstate', () => {
  const slug = new URLSearchParams(location.search).get('sistema');
  if (atual && slug !== atual.s.slug) fechar({ doHistorico: true });
  else if (!atual && slug) abrir(slug, null, { empurrar: false });
});
addEventListener('abrir-sistema', e => abrir(e.detail.slug, e.detail.origem));

// link direto: /?sistema=<slug> (slug inválido é ignorado)
const inicial = new URLSearchParams(location.search).get('sistema');
if (inicial) {
  if (buscar(inicial)) abrir(inicial, null, { empurrar: false });
  else history.replaceState(null, '', location.pathname + location.hash);
}
