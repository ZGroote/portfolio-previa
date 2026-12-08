// Réplica de teste do motor (exemplo de referência do CONTRATO.md). Só abre em localhost: /?sistema=_teste
export const passos = [
  { dica: 'Toque em "Novo pedido" para registrar um pedido.' },
  { dica: 'Arraste o pedido para "Feito", ou use o botão "Mover para Feito".' },
  { dica: 'Toque em "Salvar" e veja o histórico atualizar.' },
];

const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function vitrine(el) {
  el.innerHTML = `<div class="replica-_teste vit"><div class="col"><b>A fazer</b><i class="card"></i></div><div class="col"><b>Feito</b></div></div>`;
  const raiz = el.firstElementChild;
  return {
    play() { if (!reduz()) raiz.classList.add('rodando'); },
    pause() { raiz.classList.remove('rodando'); },
    destroy() { el.innerHTML = ''; },
  };
}

export function abrir(el, { mobile, tour }) {
  el.innerHTML = `
    <div class="replica-_teste app ${mobile ? 'mobile' : ''}">
      <div class="barra"><strong>Pedidos</strong><button type="button" data-a="novo">Novo pedido</button></div>
      <div class="quadro">
        <section class="col" data-col="fazer"><h3>A fazer</h3><div class="lista"></div></section>
        <section class="col" data-col="feito"><h3>Feito</h3><div class="lista"></div></section>
      </div>
      <div class="barra"><span class="hist">Histórico: nenhum pedido salvo</span><button type="button" data-a="salvar">Salvar</button></div>
    </div>`;
  const app = el.firstElementChild;
  const q = s => app.querySelector(s);
  let estado = { pedido: false, coluna: 'fazer', salvo: false };

  function desenhar(alvo) {
    for (const c of ['fazer', 'feito']) q(`[data-col="${c}"] .lista`).innerHTML = '';
    if (estado.pedido) {
      q(`[data-col="${estado.coluna}"] .lista`).innerHTML = `
        <div class="pedido" draggable="true" tabindex="-1">Pedido #102 · Padaria Bom Grão
          ${estado.coluna === 'fazer' ? '<button type="button" data-a="mover">Mover para Feito</button>' : ''}</div>`;
    }
    q('.hist').textContent = estado.salvo ? 'Histórico: Pedido #102 concluído' : 'Histórico: nenhum pedido salvo';
    app.querySelectorAll('.alvo').forEach(x => x.classList.remove('alvo'));
    alvo && q(alvo)?.classList.add('alvo');
  }

  function irPara(n) {
    estado = { pedido: n >= 1, coluna: n >= 2 ? 'feito' : 'fazer', salvo: n >= 3 };
    desenhar([`[data-a="novo"]`, '.pedido', `[data-a="salvar"]`][n]);
  }

  const acao = a => {
    if (a === 'novo' && !estado.pedido) { estado.pedido = true; desenhar(); tour.concluir(0); }
    if (a === 'mover' && estado.pedido && estado.coluna === 'fazer') { estado.coluna = 'feito'; desenhar(); tour.concluir(1); }
    if (a === 'salvar' && estado.coluna === 'feito' && !estado.salvo) { estado.salvo = true; desenhar(); tour.concluir(2); }
  };
  app.addEventListener('click', e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a) acao(a); });
  // arrastar com mouse/dedo (pointer events funcionam nos dois); o botão "Mover para Feito" é a alternativa
  app.addEventListener('dragstart', e => e.dataTransfer?.setData('text/plain', 'pedido'));
  q('[data-col="feito"]').addEventListener('dragover', e => e.preventDefault());
  q('[data-col="feito"]').addEventListener('drop', e => { e.preventDefault(); acao('mover'); });
  let toque = null;
  app.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && e.target.closest('.pedido') && !e.target.closest('button')) toque = e.pointerId; });
  app.addEventListener('pointerup', e => {
    if (toque !== e.pointerId) return;
    toque = null;
    if (document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-col="feito"]')) acao('mover');
  });

  return { irPara, destroy() { el.innerHTML = ''; } };
}
