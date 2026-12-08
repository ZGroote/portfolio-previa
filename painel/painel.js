import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm';
import { GOOGLE_URL, SUPABASE_KEY, SUPABASE_URL } from '../js/config.js';

const tipoLink = new URLSearchParams(location.hash.slice(1)).get('type');
const linkDeSenha = tipoLink === 'invite' || tipoLink === 'recovery';
const cliente = createClient(SUPABASE_URL, SUPABASE_KEY);
const { auth } = cliente;
const $ = id => document.getElementById(id);
const texto = (id, valor = '') => { $(id).textContent = valor; };
const dias = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const campos = 'id,inicio,fim,nome,email,empresa,mensagem,meet_url,status,criado_em';
const dataBrasilia = (iso, opcoes) => new Date(iso).toLocaleString('pt-BR', { ...opcoes, timeZone: 'America/Sao_Paulo' });
const tamanhoPagina = 20;
const dialogo = $('cancelamento');
let sessao, fator, autorizado = false, ocupado = false, conectado = false;
let redefinirSenha = linkDeSenha;
const senhaPendente = 'painel:definir-senha';
let corte, pagina = 0, cancelarId;

function extrair({ data, error }) {
  if (error) throw error;
  return data;
}

function fecharArea() {
  autorizado = false;
  $('area').hidden = true;
  dialogo.close();
  cancelarId = null;
  for (const id of ['proximas', 'historico', 'faixas']) $(id).replaceChildren();
  $('nova-faixa').reset();
  $('google-acao').hidden = true;
  for (const id of ['google-status', 'google-erro', 'conversas-erro', 'faixas-erro', 'conversas-status', 'faixas-status']) texto(id);
}

function exibir(id, foco = false) {
  for (const painel of ['login', 'nova-senha', 'verificacao', 'area']) $(painel).hidden = painel !== id;
  $('sair').hidden = !sessao;
  $('tentar').hidden = true;
  texto('estado');
  if (foco) ($(id).querySelector('h2') || $(id)).focus();
}

function limparCadastro() {
  $('cadastro').hidden = true;
  $('qr').removeAttribute('src');
  texto('chave');
  $('verificacao').reset();
  fator = null;
}

async function abrirSessao(atual, foco) {
  fecharArea();
  limparCadastro();
  sessao = atual;
  if (!sessao) { exibir('login', foco); return; }
  if (redefinirSenha || sessionStorage.getItem(senhaPendente) === sessao.user.id) {
    sessionStorage.setItem(senhaPendente, sessao.user.id);
    exibir('nova-senha', foco);
    return;
  }
  exibir('area');
  $('area').hidden = true;
  texto('estado', 'Verificando acesso ao Painel…');
  const nivel = extrair(await auth.mfa.getAuthenticatorAssuranceLevel());
  if (nivel.currentLevel !== 'aal2') {
    const { totp, all } = extrair(await auth.mfa.listFactors());
    fator = totp.find(item => item.status === 'verified')?.id;
    if (!fator) {
      for (const item of all.filter(item => item.factor_type === 'totp' && item.status === 'unverified')) {
        extrair(await auth.mfa.unenroll({ factorId: item.id }));
      }
      const cadastro = extrair(await auth.mfa.enroll({ factorType: 'totp' }));
      fator = cadastro.id;
      $('qr').src = cadastro.totp.qr_code;
      texto('chave', cadastro.totp.secret);
      $('cadastro').hidden = false;
    }
    exibir('verificacao', foco);
    return;
  }

  const acesso = await cliente.from('admins').select('user_id').eq('user_id', sessao.user.id).maybeSingle();
  if (!extrair(acesso)) { negarAcesso(); return; }
  autorizado = true;
  exibir('area');
  selecionarAba('conversas');
  if (foco) $('aba-conversas').focus();
  await Promise.all([
    executar('conversas-erro', [], carregarConversas),
    executar('faixas-erro', [], carregarFaixas),
    executar('google-erro', [], carregarGoogle),
  ]);
}

function negarAcesso() {
  fecharArea();
  texto('estado');
  texto('erro-sessao', 'Esta conta não tem acesso ao Painel');
}

function erroDePermissao(erro) {
  return erro.code === '42501' || erro.status === 403;
}

async function executar(destino, controles, acao, mensagem = 'Não foi possível concluir. Tente novamente.') {
  texto(destino);
  for (const item of controles) item.disabled = true;
  try {
    await acao();
  } catch (erro) {
    if (destino === 'conversas-erro' && $('conversas-status').textContent === 'Carregando conversas…') texto('conversas-status');
    if (sessao && erroDePermissao(erro)) negarAcesso();
    else texto(destino, mensagem);
    if (destino === 'erro-sessao' && $('login').hidden && $('nova-senha').hidden && $('verificacao').hidden && !autorizado && !erroDePermissao(erro)) {
      texto('estado');
      $('tentar').hidden = false;
    }
  } finally {
    for (const item of controles) item.disabled = false;
  }
}

async function sessaoEm(acao, controles = [], mensagem) {
  if (ocupado) return;
  ocupado = true;
  try { await executar('erro-sessao', [$('sair'), ...controles], acao, mensagem); }
  finally { ocupado = false; }
}

async function restaurar(foco = false) {
  const resultado = await auth.getSession();
  if (redefinirSenha && location.hash) history.replaceState(history.state, '', location.pathname + location.search);
  if (redefinirSenha && (resultado.error || !resultado.data.session)) {
    redefinirSenha = false;
    await abrirSessao(null, true);
    texto('erro-sessao', 'O link expirou ou é inválido. Solicite outro em “Esqueci minha senha”.');
    return;
  }
  const { session } = extrair(resultado);
  await abrirSessao(session, foco || redefinirSenha);
}

$('login').addEventListener('submit', e => {
  e.preventDefault();
  const form = new FormData(e.currentTarget);
  sessaoEm(async () => {
    let resultado;
    try {
      resultado = extrair(await auth.signInWithPassword({ email: form.get('email').trim(), password: form.get('senha') }));
    } catch {
      texto('erro-sessao', 'Não foi possível entrar. Confira o e-mail, a senha e a conexão.');
      return;
    }
    $('login').reset();
    await abrirSessao(resultado.session, true);
  }, [...$('login').querySelectorAll('button')]);
});

$('esqueci').addEventListener('click', () => {
  const email = $('email');
  texto('estado');
  texto('erro-sessao');
  if (!email.validity.valid) {
    texto('erro-sessao', 'Informe seu e-mail para solicitar um link.');
    email.focus();
    return;
  }
  sessaoEm(async () => {
    await auth.resetPasswordForEmail(email.value.trim(), {
      redirectTo: location.origin + location.pathname,
    }).catch(() => {});
    texto('estado', 'Se a conta existir, enviamos um link.');
  }, [...$('login').querySelectorAll('button')]);
});

$('nova-senha').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.currentTarget;
  const password = $('senha-nova').value;
  if (password.length < 12 || password !== $('senha-confirmacao').value) {
    texto('erro-sessao', 'Use pelo menos 12 caracteres e confirme a mesma senha.');
    $('senha-confirmacao').focus();
    return;
  }
  sessaoEm(async () => {
    extrair(await auth.updateUser({ password }));
    redefinirSenha = false;
    sessionStorage.removeItem(senhaPendente);
    form.reset();
    await restaurar(true);
  }, [form.querySelector('button')], 'Não foi possível salvar a senha. Tente novamente.');
});

$('verificacao').addEventListener('submit', e => {
  e.preventDefault();
  sessaoEm(async () => {
    try {
      extrair(await auth.mfa.challengeAndVerify({ factorId: fator, code: $('codigo').value }));
    } catch {
      texto('erro-sessao', 'Não foi possível confirmar o código. Confira o código atual no autenticador e tente novamente.');
      return;
    }
    await restaurar(true);
  }, [$('verificacao').querySelector('button')]);
});

$('tentar').addEventListener('click', () => sessaoEm(() => restaurar(true), [$('tentar')]));
$('sair').addEventListener('click', () => sessaoEm(async () => {
  extrair(await auth.signOut());
  redefinirSenha = false;
  $('nova-senha').reset();
  await abrirSessao(null, true);
}));

auth.onAuthStateChange((evento, atual) => {
  if (evento === 'PASSWORD_RECOVERY') {
    redefinirSenha = true;
    setTimeout(() => {
      if (redefinirSenha && !ocupado) void sessaoEm(() => restaurar(true));
    }, 0);
  }
  if (evento === 'TOKEN_REFRESHED' && sessao?.user.id === atual?.user.id) sessao = atual;
  if (evento === 'SIGNED_OUT' && !ocupado) {
    redefinirSenha = false;
    $('nova-senha').reset();
    texto('erro-sessao');
    void abrirSessao(null, true);
  }
});

function selecionarAba(id, foco = false) {
  for (const nome of ['conversas', 'disponibilidade']) {
    const ativa = nome === id;
    $('aba-' + nome).setAttribute('aria-selected', ativa);
    $('aba-' + nome).tabIndex = ativa ? 0 : -1;
    $(nome).hidden = !ativa;
  }
  if (foco) $('aba-' + id).focus();
}

for (const id of ['conversas', 'disponibilidade']) {
  const aba = $('aba-' + id);
  aba.addEventListener('click', () => selecionarAba(id));
  aba.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const destino = e.key === 'Home' ? 'conversas' : e.key === 'End' ? 'disponibilidade'
      : id === 'conversas' ? 'disponibilidade' : 'conversas';
    selecionarAba(destino, true);
  });
}

function elemento(tag, conteudo, classe) {
  const item = document.createElement(tag);
  if (conteudo) item.textContent = conteudo;
  if (classe) item.className = classe;
  return item;
}

function botao(rotulo, acao) {
  const b = elemento('button', rotulo, 'btn btn-ghost');
  b.type = 'button';
  b.addEventListener('click', acao);
  return b;
}

function itemConversa(conversa, futura) {
  const li = elemento('li');
  const dia = dataBrasilia(conversa.inicio, { dateStyle: 'long', timeStyle: 'short' });
  const fim = dataBrasilia(conversa.fim, { timeStyle: 'short' });
  const data = elemento('time', `${dia} – ${fim} (Brasília)`, 'muted');
  data.dateTime = conversa.inicio;
  li.append(elemento('strong', conversa.nome), data, elemento('p', [conversa.email, conversa.empresa].filter(Boolean).join(' · ')));
  if (conversa.mensagem) li.append(elemento('p', conversa.mensagem));
  if (conversa.status === 'cancelada') li.append(elemento('p', 'Cancelada', 'muted'));
  if (futura) {
    const acoes = elemento('div', '', 'painel-acoes');
    if (/^https:\/\/meet\.google\.com\//i.test(conversa.meet_url || '')) {
      const link = elemento('a', 'Entrar no Meet', 'btn btn-ghost');
      link.href = conversa.meet_url;
      acoes.append(link);
    }
    const cancelar = botao('Cancelar', () => {
      cancelarId = conversa.id;
      dialogo.returnValue = '';
      dialogo.showModal();
    });
    cancelar.setAttribute('aria-label', `Cancelar conversa com ${conversa.nome}`);
    acoes.append(cancelar);
    li.append(acoes);
  }
  return li;
}

async function carregarConversas(aviso) {
  corte = new Date().toISOString();
  pagina = 0;
  $('mais').hidden = true;
  texto('conversas-status', 'Carregando conversas…');
  const proximas = extrair(await cliente.from('conversas').select(campos)
    .eq('status', 'confirmada').gte('inicio', corte).order('inicio').order('id'));
  if (!autorizado) return;
  $('proximas').replaceChildren(...(proximas.length ? proximas.map(c => itemConversa(c, true)) : [elemento('li', 'Nenhuma conversa próxima.', 'muted')]));
  await carregarHistorico(true, aviso);
}

async function carregarHistorico(reiniciar, aviso) {
  const inicio = pagina * tamanhoPagina;
  const historico = extrair(await cliente.from('conversas').select(campos)
    .or(`inicio.lt.${corte},status.eq.cancelada`).order('inicio', { ascending: false }).order('id')
    .range(inicio, inicio + tamanhoPagina));
  if (!autorizado) return;
  const itens = historico.slice(0, tamanhoPagina).map(c => itemConversa(c, false));
  const quantidade = itens.length;
  if (reiniciar) $('historico').replaceChildren();
  if (!itens.length && reiniciar) itens.push(elemento('li', 'Nenhuma conversa no histórico.', 'muted'));
  $('historico').append(...itens);
  $('mais').hidden = historico.length <= tamanhoPagina;
  pagina++;
  texto('conversas-status', aviso || (reiniciar ? '' : `${quantidade} conversas carregadas.`));
}

$('mais').addEventListener('click', () => executar('conversas-erro', [$('mais')], () => carregarHistorico(false)));
dialogo.addEventListener('close', () => {
  const id = cancelarId;
  cancelarId = null;
  if (!autorizado || !id || dialogo.returnValue !== 'cancelar') return;
  const controles = [...$('proximas').querySelectorAll('button'), $('mais')];
  void executar('conversas-erro', controles, async () => {
    const linha = extrair(await cliente.from('conversas').update({ status: 'cancelada' })
      .eq('id', id).eq('status', 'confirmada').select('id').maybeSingle());
    if (!linha) {
      await carregarConversas('A conversa já foi alterada. Confira a lista atualizada.');
      return;
    }
    await carregarConversas('Conversa cancelada. Apague manualmente o compromisso no Google Agenda.');
  });
});

const formFaixa = $('nova-faixa');
$('dia').append(...dias.map((nome, i) => new Option(nome, i)));
async function carregarFaixas(aviso) {
  const faixas = extrair(await cliente.from('disponibilidade').select('id,dia_semana,inicio,fim').order('dia_semana').order('inicio').order('id'));
  if (!autorizado) return;
  $('faixas').replaceChildren(...faixas.map(faixa => {
    const rotulo = `${dias[faixa.dia_semana]} · ${faixa.inicio.slice(0, 5)}–${faixa.fim.slice(0, 5)}`;
    const li = elemento('li');
    const remover = botao('Remover faixa', () => executar('faixas-erro', [...formFaixa.elements, ...$('faixas').querySelectorAll('button')], async () => {
      extrair(await cliente.from('disponibilidade').delete().eq('id', faixa.id));
      await carregarFaixas('Faixa removida.');
      if (autorizado) $('dia').focus();
    }));
    remover.setAttribute('aria-label', `Remover faixa de ${rotulo}`);
    li.append(elemento('strong', rotulo), remover);
    return li;
  }));
  texto('faixas-status', aviso || (faixas.length ? '' : 'Nenhuma faixa de disponibilidade cadastrada.'));
  if (aviso && !faixas.length) texto('faixas-status', `${aviso} Nenhuma faixa de disponibilidade cadastrada.`);
}

formFaixa.addEventListener('submit', e => {
  e.preventDefault();
  const valores = new FormData(formFaixa);
  const inicio = valores.get('inicio'), fim = valores.get('fim');
  if (fim <= inicio) {
    texto('faixas-erro', 'O fim precisa ser depois do início.');
    $('fim').focus();
    return;
  }
  const controles = [...formFaixa.elements, ...$('faixas').querySelectorAll('button')];
  void executar('faixas-erro', controles, async () => {
    extrair(await cliente.from('disponibilidade').insert({ dia_semana: Number(valores.get('dia')), inicio, fim }));
    formFaixa.reset();
    await carregarFaixas('Faixa adicionada.');
  });
});

async function google(acao, extras = {}) {
  const atual = extrair(await auth.getSession()).session;
  if (!atual || !autorizado) throw new Error();
  const resposta = await fetch(GOOGLE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${atual.access_token}` },
    body: JSON.stringify({ acao, ...extras }),
  });
  const dados = await resposta.json();
  if (!resposta.ok || dados.erro) throw new Error();
  return dados;
}

async function carregarGoogle() {
  texto('google-status', 'Verificando conexão…');
  try {
    const dados = await google('status');
    if (!autorizado) return;
    conectado = dados.conectado;
    texto('google-status', conectado ? `Google conectado: ${dados.email || 'conta autorizada'}` : 'Google Agenda desconectado.');
    texto('google-acao', conectado ? 'Desconectar Google Agenda' : 'Conectar Google Agenda');
  } catch (erro) {
    if (!autorizado) return;
    texto('google-status');
    texto('google-acao', 'Verificar conexão novamente');
    throw erro;
  } finally {
    if (autorizado) $('google-acao').hidden = false;
  }
}

$('google-acao').addEventListener('click', () => executar('google-erro', [$('google-acao')], async () => {
  if (!$('google-status').textContent) {
    await carregarGoogle();
  } else if (conectado) {
    await google('desconectar');
    await carregarGoogle();
  } else {
    const destino = new URL((await google('url', { volta: location.href })).url);
    if (destino.origin !== 'https://accounts.google.com') throw new Error();
    location.assign(destino.href);
  }
}, 'Não foi possível acessar o Google Agenda. Tente novamente.'));

void sessaoEm(restaurar);
