import { AGENDA_URL, TURNSTILE_SITE_KEY } from './config.js';

const fuso = 'America/Sao_Paulo';
export const dataBR = (iso, opcoes) => new Date(iso).toLocaleString('pt-BR', { timeZone: fuso, ...opcoes });
const diaBR = iso => dataBR(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const horaBR = iso => dataBR(iso, { hour: '2-digit', minute: '2-digit' });

export async function agenda(acao, dados = {}) {
  let resposta;
  try {
    resposta = await fetch(AGENDA_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ acao, ...dados }), referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error('Não foi possível conectar à agenda. Confira a conexão e tente de novo.');
  }
  const dadosResposta = await resposta.json().catch(() => ({}));
  if (!resposta.ok || dadosResposta.erro) {
    const erro = {
      email_com_conversa: 'Você já tem uma conversa marcada. Veja seu e-mail para acessar os detalhes.',
      robo: 'A proteção da agenda bloqueou o envio. Tente novamente em instantes.',
      limite: 'A proteção da agenda bloqueou novas tentativas por enquanto. Tente mais tarde.',
    }[dadosResposta.codigo] || dadosResposta.erro || 'Não foi possível completar a ação. Tente de novo.';
    throw Object.assign(new Error(erro), { codigo: dadosResposta.codigo });
  }
  return dadosResposta;
}

export function memoria() {
  try { return JSON.parse(localStorage.getItem('conversa')); } catch { return null; }
}

export function atualizarMemoria(conversa) {
  try {
    if (!conversa) localStorage.removeItem('conversa');
    else {
      const { chave, inicio, meet } = conversa;
      localStorage.setItem('conversa', JSON.stringify({ chave, inicio, meet }));
    }
  } catch {}
}

export function botao(texto, acao, variante = 'btn-ghost') {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'btn ' + variante;
  el.textContent = texto;
  el.addEventListener('click', acao);
  return el;
}

export function link(texto, href, variante = 'btn-ghost') {
  const el = document.createElement('a');
  el.className = 'btn ' + variante;
  el.textContent = texto;
  el.href = href;
  return el;
}

export function painel(raiz, titulo, moverFoco = true) {
  raiz.innerHTML = '<h2 tabindex="-1"></h2><p class="agenda-alerta" role="alert"></p><div class="agenda-corpo"></div><div class="agenda-acoes"></div>';
  const [h, alerta, corpo, acoes] = raiz.children;
  h.textContent = titulo;
  if (moverFoco) h.focus();
  return { alerta, corpo, acoes };
}

export function mostrarConversa(raiz, titulo, conversa, moverFoco = true) {
  const vista = painel(raiz, titulo, moverFoco);
  const quando = document.createElement('p');
  quando.textContent = diaBR(conversa.inicio) + ' às ' + horaBR(conversa.inicio) + ' (horário de Brasília)';
  vista.corpo.append(quando);
  try {
    const meet = new URL(conversa.meet);
    if (meet.protocol === 'https:') {
      const entrar = link('Entrar no Meet', meet.href, '');
      entrar.target = '_blank';
      entrar.rel = 'noopener noreferrer';
      vista.acoes.append(entrar);
    }
  } catch {}
  return vista;
}

export async function seletorHorarios(raiz, { escolher, voltar, aviso = '', focus = true }) {
  const carregar = () => seletorHorarios(raiz, { escolher, voltar });
  const carregando = painel(raiz, 'Carregando horários…', focus);
  if (voltar) carregando.acoes.append(botao('Voltar', voltar));
  let resposta;
  try {
    resposta = await agenda('horarios');
  } catch (erro) {
    if (!carregando.corpo.isConnected) return;
    const vista = painel(raiz, 'Horários indisponíveis', focus);
    vista.alerta.textContent = erro.message;
    vista.acoes.append(botao('Tentar de novo', carregar));
    if (voltar) vista.acoes.append(botao('Voltar', voltar));
    return;
  }
  if (!carregando.corpo.isConnected) return;
  const dias = new Map();
  for (const iso of resposta.horarios || []) {
    if (!(Date.parse(iso) > Date.now())) continue;
    const dia = diaBR(iso);
    if (!dias.has(dia)) dias.set(dia, []);
    dias.get(dia).push(iso);
  }
  function listarDias(foco = true) {
    const titulo = resposta.fechado ? 'Agenda fechada' : dias.size ? 'Escolha um dia' : 'Sem horários disponíveis';
    const vista = painel(raiz, titulo, foco);
    vista.alerta.textContent = aviso;
    if (dias.size) {
      vista.corpo.className = 'agenda-opcoes';
      for (const [dia, horarios] of dias) vista.corpo.append(botao(dia, () => listarHoras(dia, horarios)));
    } else {
      vista.corpo.textContent = resposta.fechado ? 'A agenda está fechada agora. Tente mais tarde.' : 'Nenhum horário livre nos próximos 14 dias.';
      vista.acoes.append(botao('Atualizar horários', carregar));
    }
    if (voltar) vista.acoes.append(botao('Voltar', voltar));
  }
  function listarHoras(dia, horarios) {
    const vista = painel(raiz, 'Escolha um horário');
    vista.corpo.textContent = dia + ' · horário de Brasília';
    const opcoes = document.createElement('div');
    opcoes.className = 'agenda-opcoes';
    for (const iso of horarios) opcoes.append(botao(horaBR(iso), () => escolher(iso, () => listarHoras(dia, horarios))));
    vista.corpo.append(opcoes);
    vista.acoes.append(botao('Voltar aos dias', () => listarDias()));
  }
  listarDias(focus);
}

let scriptTurnstile;
function turnstile() {
  scriptTurnstile ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.onload = () => window.turnstile.ready(() => resolve(window.turnstile));
    script.onerror = () => { script.remove(); scriptTurnstile = undefined; reject(new Error()); };
    document.head.append(script);
  });
  return scriptTurnstile;
}

function iniciar(raiz) {
  const dados = { nome: '', email: '', empresa: '', mensagem: '' };
  try { dados.mensagem = sessionStorage.getItem('contexto-agenda') || ''; } catch {}
  window.addEventListener('contexto-agenda', event => {
    if (typeof event.detail !== 'string') return;
    dados.mensagem = event.detail;
    const mensagem = raiz.querySelector('#agenda-mensagem');
    if (mensagem) mensagem.value = dados.mensagem;
  });

  function selecionar(aviso = '', focus = true) {
    seletorHorarios(raiz, { escolher: formulario, aviso, focus });
  }

  function gerir(vista, chave) {
    vista.acoes.append(link('Remarcar ou cancelar', './reuniao/?' + new URLSearchParams({ c: chave })));
  }

  function confirmar(conversa) {
    atualizarMemoria(conversa);
    try { sessionStorage.removeItem('contexto-agenda'); } catch {}
    const vista = mostrarConversa(raiz, 'Conversa confirmada', conversa);
    const aviso = document.createElement('p');
    aviso.textContent = 'Enviamos tudo para o seu e-mail.';
    vista.corpo.append(aviso);
    const calendario = new URL('https://calendar.google.com/calendar/render');
    const instante = iso => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, '');
    calendario.search = new URLSearchParams({
      action: 'TEMPLATE', text: 'Conversa com João Groote',
      dates: instante(conversa.inicio) + '/' + instante(conversa.fim),
      ctz: fuso, location: conversa.meet || '',
    });
    const adicionar = link('Adicionar à agenda', calendario.href);
    adicionar.target = '_blank';
    adicionar.rel = 'noopener noreferrer';
    vista.acoes.append(adicionar);
    gerir(vista, conversa.chave);
  }

  function formulario(inicio, voltar) {
    const vista = painel(raiz, 'Seus dados');
    vista.alerta.id = 'agenda-erro';
    vista.corpo.innerHTML = `<p></p>
      <form class="agenda-form">
        <label for="agenda-nome">Nome</label><input id="agenda-nome" name="nome" autocomplete="name" maxlength="120" required>
        <label for="agenda-email">E-mail</label><input id="agenda-email" name="email" type="email" autocomplete="email" maxlength="254" required>
        <label for="agenda-empresa">Empresa (opcional)</label><input id="agenda-empresa" name="empresa" autocomplete="organization" maxlength="120">
        <label for="agenda-mensagem">O que você quer construir? (opcional)</label><textarea id="agenda-mensagem" name="mensagem" rows="4" maxlength="2000"></textarea>
        <div class="agenda-isca" aria-hidden="true"><input name="site" tabindex="-1" autocomplete="off" aria-label="Deixe em branco"></div>
        <div data-turnstile hidden></div>
        <div class="agenda-acoes"><button class="btn" type="submit">Confirmar conversa</button></div>
      </form>`;
    vista.corpo.firstElementChild.textContent = diaBR(inicio) + ' às ' + horaBR(inicio) + ' (horário de Brasília)';
    const form = vista.corpo.querySelector('form');
    const enviar = form.querySelector('button');
    for (const [nome, valor] of Object.entries(dados)) {
      const campo = form.elements[nome];
      campo.value = valor;
      campo.setAttribute('aria-describedby', vista.alerta.id);
      campo.addEventListener('input', () => campo.removeAttribute('aria-invalid'));
    }
    const preservar = () => { for (const nome of Object.keys(dados)) dados[nome] = form.elements[nome].value; };
    let widget, captcha, token = '', enviando = false;
    const anterior = botao('Voltar aos horários', () => { preservar(); captcha?.remove(widget); voltar(); });
    form.querySelector('.agenda-acoes').append(anterior);

    if (TURNSTILE_SITE_KEY) {
      const defesa = form.querySelector('[data-turnstile]');
      defesa.hidden = false;
      turnstile().then(api => {
        if (!form.isConnected) return;
        widget = api.render(defesa, {
          sitekey: TURNSTILE_SITE_KEY, theme: 'auto',
          callback: valor => { token = valor; vista.alerta.textContent = ''; },
          'expired-callback': () => { token = ''; },
          'error-callback': () => { token = ''; vista.alerta.textContent = 'A verificação de segurança falhou. Tente de novo.'; },
        });
        captcha = api;
      }).catch(() => { if (form.isConnected) vista.alerta.textContent = 'Não foi possível carregar a verificação de segurança.'; });
    }

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (enviando) return;
      preservar();
      if (TURNSTILE_SITE_KEY && !token) {
        vista.alerta.textContent = 'Aguarde a verificação de segurança antes de confirmar.';
        return;
      }
      enviando = anterior.disabled = enviar.disabled = true;
      enviar.textContent = 'Confirmando…';
      vista.alerta.textContent = '';
      try {
        const conversa = await agenda('agendar', { inicio, ...dados, turnstile: token, site: form.elements.site.value });
        captcha?.remove(widget);
        confirmar(conversa);
      } catch (erro) {
        if (erro.codigo === 'horario_indisponivel') {
          captcha?.remove(widget);
          selecionar('Esse horário acabou de ser reservado. Escolha outro.');
          return;
        }
        vista.alerta.textContent = erro.message;
        if (erro.codigo === 'email_com_conversa') {
          form.elements.email.setAttribute('aria-invalid', 'true');
          form.elements.email.focus();
        }
        token = '';
        captcha?.reset(widget);
      } finally {
        enviando = anterior.disabled = enviar.disabled = false;
        enviar.textContent = 'Confirmar conversa';
      }
    });
  }

  async function voltarAoSite(focus = false) {
    const salva = memoria();
    if (!salva?.chave || !(Date.parse(salva.inicio) > Date.now())) {
      atualizarMemoria(null);
      selecionar('', focus);
      return;
    }
    painel(raiz, 'Verificando sua conversa…', focus);
    try {
      const conversa = await agenda('ver', { chave: salva.chave });
      if (!(Date.parse(conversa.inicio) > Date.now())) {
        atualizarMemoria(null);
        selecionar('', focus);
        return;
      }
      atualizarMemoria({ ...conversa, chave: salva.chave });
      const vista = mostrarConversa(raiz, 'Sua conversa é ' + dataBR(conversa.inicio, { weekday: 'long' }) + ', ' + horaBR(conversa.inicio), conversa, focus);
      gerir(vista, salva.chave);
      vista.acoes.append(botao('Marcar outra', () => { atualizarMemoria(null); selecionar(); }));
    } catch (erro) {
      if (erro.codigo === 'chave_invalida') {
        atualizarMemoria(null);
        selecionar('', focus);
        return;
      }
      const vista = painel(raiz, 'Não foi possível verificar sua conversa', focus);
      vista.alerta.textContent = erro.message;
      vista.acoes.append(botao('Tentar de novo', () => voltarAoSite(true)));
    }
  }

  window.addEventListener('pageshow', event => { if (event.persisted) voltarAoSite(); });
  voltarAoSite();
}

const raiz = document.querySelector('#agenda-app');
if (raiz) iniciar(raiz);
