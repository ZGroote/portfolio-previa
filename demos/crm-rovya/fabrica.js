// FÁBRICA: pedidos de reel (crm_video_pedidos). A Sabrina cria o pedido; as Codex produzem; aqui ela vê o andamento.
// O formulário do roteiro vem de window.FabricaForm (fabrica-form.js): modelos, montar(el, modeloId, inicial), ler(el).
import { sb, $, main, esc, toast, q, rotulo, listaClientes, opcoesClientes } from './util.js';

const STATUS = [['novo', 'Na fila'], ['produzindo', 'Produzindo'], ['para_aprovacao', 'Para aprovar'], ['ajuste', 'Ajuste pedido'], ['erro', 'Com erro'], ['aprovado', 'Aprovado']];
const quando = t => t ? new Date(t).toLocaleString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';

export async function fabrica() {
  const ps = await q(sb.from('crm_video_pedidos').select('*,crm_clientes(nome,empresa),crm_projetos(nome)').order('criado_em', { ascending: false }));
  const nome = p => p.crm_clientes?.empresa || p.crm_clientes?.nome || '—';
  main.innerHTML = `<div class="topo"><div><div class="eyebrow">Operação</div><h1>Fábrica</h1><p>Pedidos de reel. Cada um vai para a fila, as Codex produzem e o vídeo volta aqui para aprovar.</p></div>
    <div class="acoes"><button class="bt" id="novoReel">Novo reel</button></div></div>
    ${ps.length ? '' : '<p class="vazio">Nenhum pedido ainda.</p>'}
    ${STATUS.map(([k, l]) => {
      const lst = ps.filter(x => x.status === k); if (!lst.length) return '';
      return `<section style="margin-bottom:18px"><h3>${l} <span class="mute">${lst.length}</span></h3><div class="grade">${lst.map(x => `<div class="card"><b>${esc(x.roteiro?.titulo || x.roteiro?.slug || 'Sem título')}</b>
        <small class="mute" style="display:block">${esc(nome(x))} · ${esc(x.crm_projetos?.nome || '')}</small>
        <small class="mute" style="display:block">${esc(rotulo(window.FabricaForm?.modelos?.map(m => [m.id, m.nome]) || [], x.modelo))} · ${quando(x.criado_em)}${x.tentativas ? ` · ${x.tentativas} tentativa(s)` : ''}</small>
        ${x.erro ? `<small class="atrasado" style="display:block">${esc(x.erro)}</small>` : ''}
        ${x.status === 'erro' ? `<button class="bt peq" data-retry="${x.id}">Tentar de novo</button>` : ''}
        ${x.status === 'para_aprovacao' ? `<a class="bt peq" href="#/projeto/${esc(x.projeto_id)}">Ver entrega</a>` : ''}</div>`).join('')}</div></section>`;
    }).join('')}`;
  $('#novoReel').onclick = async () => { if (await novoReel()) fabrica(); };
  main.querySelectorAll('[data-retry]').forEach(b => b.onclick = async () => {
    try { await q(sb.from('crm_video_pedidos').update({ status: 'novo', erro: null }).eq('id', b.dataset.retry)); toast('Voltou para a fila'); } catch (e) { toast(e.message, true); }
    fabrica();
  });
}

async function novoReel() {
  const FF = window.FabricaForm;
  if (!FF) { toast('O formulário de roteiro ainda não carregou (fabrica-form.js).', true); return false; }
  const [cs, pj] = await Promise.all([listaClientes(), q(sb.from('crm_projetos').select('id,nome,cliente_id').eq('status', 'ativo').order('nome'))]);
  const dlg = $('#dlg'), f = $('#dlgf'), opt = l => l.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('');
  f.innerHTML = `<h2>Novo reel</h2>
    <label>Cliente<select id="fCli" required>${opt([['', 'Escolha…'], ...opcoesClientes(cs)])}</select></label>
    <label>Projeto<select id="fProj" required></select></label>
    <label>Modelo<select id="fMod" required>${opt(FF.modelos.map(m => [m.id, m.nome]))}</select></label>
    <div id="fRot"></div>
    <div class="rodape"><button class="bt fantasma" value="cancelar" formnovalidate>Cancelar</button><button class="bt" value="ok">Pedir reel</button></div>`;
  const projs = () => { $('#fProj').innerHTML = opt(pj.filter(p => p.cliente_id === $('#fCli').value).map(p => [p.id, p.nome])); };
  const rot = () => FF.montar($('#fRot'), $('#fMod').value);
  $('#fCli').onchange = projs; $('#fMod').onchange = rot; projs(); rot();
  let roteiro;
  f.onsubmit = e => {
    if (e.submitter?.value !== 'ok') return;
    try { roteiro = FF.ler($('#fRot')); } catch (err) { e.preventDefault(); toast(err.message, true); }
  };
  dlg.showModal();
  const ok = await new Promise(res => { dlg.onclose = () => res(dlg.returnValue === 'ok'); });
  f.onsubmit = null;
  if (!ok) return false;
  try {
    await q(sb.from('crm_video_pedidos').insert({ cliente_id: $('#fCli').value, projeto_id: $('#fProj').value, modelo: $('#fMod').value, roteiro, status: 'novo' }));
    toast('Pedido na fila'); return true;
  } catch (e) { toast(e.message, true); return false; }
}
