// Início: cards dos sistemas (empilham na rolagem) e seção atual no nav.
import { sistemas, carregar } from '../replicas/index.js';

const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Cards dos sistemas ---------- */
const lista = document.getElementById('lista-sistemas');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
lista.innerHTML = sistemas.map((s, i) => `
  <li style="--i:${i}">
    <button class="card-sistema" type="button" data-sistema="${s.slug}" aria-label="Experimentar ${esc(s.nome)}${s.cliente ? ' da ' + esc(s.cliente) : ''}">
      <div class="vitrine" data-rotulo="${s.slug}" aria-hidden="true"></div>
      <div class="card-corpo">
        <div class="card-texto">
          <p class="card-topo"><span>${esc(s.setor)}${s.ecossistema ? ` · Ecossistema ${esc(s.ecossistema)}` : ''}</span><span>${String(i + 1).padStart(2, '0')} / ${String(sistemas.length).padStart(2, '0')}</span></p>
          <h3>${esc(s.nome)}</h3>
          <p class="antes-depois"><span><b>Antes</b>${esc(s.antes)}</span><span><b>Depois</b>${esc(s.depois)}</span></p>
        </div>
        <span class="experimentar">Experimentar <span aria-hidden="true">→</span></span>
      </div>
    </button>
  </li>`).join('');
// abrir o sistema (cards e a janela do hero): o overlay (js/overlay.js) carrega à parte e escuta este evento
document.addEventListener('click', e => {
  const b = e.target.closest('[data-sistema]');
  if (b) dispatchEvent(new CustomEvent('abrir-sistema', { detail: { slug: b.dataset.sistema, origem: b } }));
});
import('./overlay.js');
import('./efeitos.js');

// vitrines: a réplica só carrega quando o card aparece, e pausa fora da tela.
// Réplica ainda não construída = fica a hachura de placeholder.
const vitrines = new Map(); // el -> instância
const ioVitrine = new IntersectionObserver(entradas => {
  for (const { target: el, isIntersecting: dentro } of entradas) {
    if (!vitrines.has(el) && dentro) {
      vitrines.set(el, null);
      const slug = el.closest('[data-sistema]').dataset.sistema;
      carregar(slug)
        .then(m => { const inst = m.vitrine?.(el, { mobile: matchMedia('(max-width: 639px)').matches }); vitrines.set(el, inst); if (!reduz) inst?.play?.(); })
        .catch(() => {});
    } else if (vitrines.get(el)) {
      const inst = vitrines.get(el);
      dentro && !reduz ? inst.play?.() : inst.pause?.();
    }
  }
}, { rootMargin: '100px' });
lista.querySelectorAll('.vitrine').forEach(v => ioVitrine.observe(v));

/* ---------- Seção atual no nav ---------- */
const links = [...document.querySelectorAll('.nav-links a')];
const secoes = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const io = new IntersectionObserver(entradas => {
  for (const e of entradas) {
    if (!e.isIntersecting) continue;
    for (const a of links) {
      if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach(s => io.observe(s));
