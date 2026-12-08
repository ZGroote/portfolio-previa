// Transforma uma demo (demos/<slug>/, o produto real sem login) num módulo com a mesma
// interface das réplicas: { passos, vitrine, abrir }. O overlay (js/overlay.js) não muda.
// Contrato da demo: demos/CONTRATO.md · ponte iframe ↔ portfólio: demos/ponte.js
const base = slug => new URL(`./${slug}/`, import.meta.url);

export function criarDemo({ slug, nome, passos = [], celular = false }) {
  // card: print real da demo; sem capa ainda = fica a hachura de placeholder
  function vitrine(el, { mobile }) {
    const img = new Image();
    img.alt = '';
    img.decoding = 'async';
    img.loading = 'lazy';
    img.src = new URL(mobile ? 'capa-m.webp' : 'capa.webp', base(slug)).href;
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top';
    img.onerror = () => img.remove();
    el.append(img);
    return { play() {}, pause() {}, destroy() { img.remove(); } };
  }

  function abrir(el, { mobile, tour }) {
    // visitante no celular: a demo ocupa a tela toda. No computador: barra Computador | Celular;
    // trocar só redimensiona o iframe (sem recarregar), então o que a pessoa fez continua lá.
    el.style.cssText = mobile ? 'display:grid;overflow:hidden;padding:0' : 'display:grid;grid-template-rows:auto 1fr;overflow:hidden;padding:0';
    const area = document.createElement('div');
    area.style.cssText = 'position:relative;display:grid;place-items:center;min-height:0;overflow:hidden';
    const caixa = document.createElement('div');
    const frame = document.createElement('iframe');
    frame.title = `${nome} (demonstração)`;
    frame.src = new URL('index.html', base(slug)).href;
    frame.style.cssText = 'display:block;width:100%;height:100%;border:0;background:#fff';
    caixa.append(frame);
    area.append(caixa);
    const modo = m => {
      caixa.style.cssText = m === 'celular'
        ? 'box-sizing:border-box;width:410px;max-width:calc(100% - 24px);height:min(820px,calc(100% - 24px));border:10px solid #111;border-radius:40px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5);background:#000'
        : 'position:absolute;inset:0';
      barra?.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.modo === m));
    };
    let barra = null;
    if (!mobile) {
      barra = document.createElement('div');
      barra.setAttribute('role', 'group');
      barra.setAttribute('aria-label', 'Ver como');
      barra.style.cssText = 'display:flex;justify-content:center;gap:4px;padding:6px;border-bottom:1px solid #1f2430;background:#0a0c10';
      barra.innerHTML = ['computador', 'celular'].map(m => `<button type="button" data-modo="${m}" style="min-height:32px;padding:0 14px;border:1px solid #2a3040;border-radius:999px;background:none;color:inherit;font:13px/1 system-ui,sans-serif;cursor:pointer">${m === 'celular' ? 'Celular' : 'Computador'}</button>`).join('');
      const estilo = document.createElement('style');
      estilo.textContent = '[data-modo][aria-pressed="true"]{background:#e6e9ef!important;color:#0a0c10!important;border-color:#e6e9ef!important}';
      barra.append(estilo);
      barra.onclick = e => { const m = e.target.closest('[data-modo]')?.dataset.modo; if (m) modo(m); };
      el.append(barra);
    }
    el.append(area);
    modo(celular && !mobile ? 'celular' : 'computador');

    let passo = 0, pronta = false;
    const irRota = () => {
      const rota = passos[passo]?.rota;
      if (pronta && rota) frame.contentWindow?.postMessage({ fonte: 'portfolio', tipo: 'ir', rota }, location.origin);
    };
    const ouvir = e => {
      if (e.source !== frame.contentWindow || e.origin !== location.origin || e.data?.fonte !== 'demo') return;
      if (e.data.tipo === 'pronto') { pronta = true; irRota(); }
      // ação certa do passo atual avança o passo a passo; ações fora de ordem não fazem nada
      if (e.data.tipo === 'acao' && passos[passo]?.acao === e.data.nome) tour.concluir(passo);
    };
    addEventListener('message', ouvir);

    return {
      irPara(n) { passo = n; irRota(); },
      destroy() { removeEventListener('message', ouvir); frame.src = 'about:blank'; barra?.remove(); area.remove(); el.style.cssText = ''; },
    };
  }

  return { passos: passos.map(({ dica }) => ({ dica })), vitrine, abrir };
}
