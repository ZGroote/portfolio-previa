import { dados, eventos } from './fixtures.js';

const memoria = new Map();
export const memoriaDemo = {
  getItem: chave => memoria.get(chave) ?? null,
  setItem: (chave, valor) => memoria.set(chave, String(valor)),
  removeItem: chave => memoria.delete(chave),
};

const conta = 'demonstracao@rovya.example';
const sessao = { access_token: 'demo', expires_at: Infinity, user: { id: 'demo', email: conta } };
const resposta = data => ({ data, error: null });
const limitado = 'Indisponível na demonstração.';
const agora = () => new Date().toISOString();
const tabela = nome => dados[nome] ??= [];
const ref = {
  crm_clientes: 'cliente_id', crm_projetos: 'projeto_id', crm_oportunidades: 'oportunidade_id',
  crm_propostas: 'proposta_id', crm_contratos: 'contrato_id', crm_etapas: 'etapa_id', crm_entregas: 'entrega_id',
};
const inversa = {
  crm_clientes: { crm_projetos: 'cliente_id', crm_oportunidades: 'cliente_id', crm_interacoes: 'cliente_id' },
  crm_projetos: { crm_etapas: 'projeto_id', crm_parcelas: 'projeto_id', crm_tarefas: 'projeto_id' },
  crm_etapas: { crm_entregas: 'etapa_id' },
  crm_entregas: { crm_anexos: 'entrega_id' },
};

function relacao(nome, linha, alvo) {
  const campo = inversa[nome]?.[alvo];
  if (campo) return tabela(alvo).filter(x => x[campo] === linha.id);
  return tabela(alvo).find(x => x.id === linha[ref[alvo]]) || null;
}

function separar(texto) {
  let nivel = 0, inicio = 0;
  const itens = [];
  for (let i = 0; i < texto.length; i++) {
    if (texto[i] === '(') nivel++;
    if (texto[i] === ')') nivel--;
    if (texto[i] === ',' && nivel === 0) { itens.push(texto.slice(inicio, i).trim()); inicio = i + 1; }
  }
  itens.push(texto.slice(inicio).trim());
  return itens;
}

function projetar(nome, linha, colunas) {
  const resultado = {};
  for (const coluna of separar(colunas)) {
    if (coluna === '*') { Object.assign(resultado, linha); continue; }
    const aninhada = /^([\w]+)(?:![\w]+)?\((.*)\)$/.exec(coluna);
    if (!aninhada) { resultado[coluna] = linha[coluna] ?? null; continue; }
    const [, alvo, campos] = aninhada, valor = relacao(nome, linha, alvo);
    resultado[alvo] = Array.isArray(valor) ? valor.map(x => projetar(alvo, x, campos))
      : valor && projetar(alvo, valor, campos);
  }
  return resultado;
}

function valorEm(nome, linha, caminho) {
  const partes = caminho.split('.');
  const campo = partes.pop();
  for (const alvo of partes) {
    linha = linha && relacao(nome, linha, alvo);
    nome = alvo;
  }
  return linha?.[campo] ?? null;
}

function comparar(valor, op, alvo) {
  if (op === 'is') return valor === alvo;
  if (op === 'eq') return valor === alvo || (valor != null && alvo != null && String(valor) === String(alvo));
  if (op === 'neq') return valor != null && !comparar(valor, 'eq', alvo);
  if (op === 'in') return (Array.isArray(alvo) ? alvo : separar(alvo.slice(1, -1))).some(x => comparar(valor, 'eq', x));
  if (valor === null || alvo === null) return false;
  if (op === 'lte') return valor <= alvo;
  if (op === 'gte') return valor >= alvo;
  if (op === 'lt') return valor < alvo;
  return valor > alvo;
}

function inserir(nome, valor) {
  const linha = { id: crypto.randomUUID(), criado_em: agora(), atualizado_em: agora(), ordem: tabela(nome).length + 1, ...valor };
  tabela(nome).push(linha);
  return linha;
}

function atualizar(nome, linha, valor) {
  if (nome === 'crm_entregas' && valor.status && valor.status !== linha.status) {
    if (valor.status === 'revisao') linha.revisoes = (linha.revisoes || 0) + 1;
    if (valor.status === 'enviado') linha.enviado_em = agora();
    linha.aprovado_em = valor.status === 'aprovado' ? agora() : null;
  }
  Object.assign(linha, valor);
  return linha;
}

class Consulta {
  constructor(nome) {
    this.nome = nome;
    this.method = 'GET';
    this.filtros = [];
    this.ordens = [];
    this.de = 0;
  }
  select(campos = '*') { this.campos = campos; return this; }
  filter(campo, op, alvo, inverso = false) {
    this.filtros.push(row => comparar(valorEm(this.nome, row, campo), op, alvo) !== inverso);
    return this;
  }
  eq(c, v) { return this.filter(c, 'eq', v); }
  neq(c, v) { return this.filter(c, 'neq', v); }
  is(c, v) { return this.filter(c, 'is', v); }
  in(c, v) { return this.filter(c, 'in', v); }
  lte(c, v) { return this.filter(c, 'lte', v); }
  gte(c, v) { return this.filter(c, 'gte', v); }
  not(c, op, v) { return this.filter(c, op, v, true); }
  match(campos) { for (const [c, v] of Object.entries(campos)) this.eq(c, v); return this; }
  or(expr) {
    const montar = texto => {
      if (texto.startsWith('and(')) {
        const partes = separar(texto.slice(4, -1)).map(montar);
        return row => partes.every(f => f(row));
      }
      const [, c, neg, op, bruto] = /^([\w.]+?)\.(not\.)?(eq|neq|gte|lte|in|is)\.(.*)$/.exec(texto);
      const v = bruto === 'null' ? null : bruto;
      return row => comparar(valorEm(this.nome, row, c), op, v) !== Boolean(neg);
    };
    const filtros = separar(expr).map(montar);
    this.filtros.push(row => filtros.some(f => f(row)));
    return this;
  }
  order(c, opcoes = {}) { this.ordens.push([c, opcoes]); return this; }
  range(de, ate) { this.de = de; this.ate = ate + 1; return this; }
  limit(n) { this.ate = this.de + n; return this; }
  maybeSingle() { this.unica = true; return this; }
  single() { return this.maybeSingle(); }
  insert(valores) { this.method = 'POST'; this.valores = [valores].flat(); return this; }
  upsert(valores) { this.inserirOuAtualizar = true; return this.insert(valores); }
  update(valores) { this.method = 'PATCH'; this.valores = valores; return this; }
  delete() { this.method = 'DELETE'; return this; }
  executar() {
    const nome = this.nome;
    let linhas = tabela(nome).filter(row => this.filtros.every(f => f(row)));
    if (this.method === 'POST') linhas = this.valores.map(valor => {
      const existente = this.inserirOuAtualizar && tabela(nome).find(x => valor.id ? x.id === valor.id : valor.chave && x.chave === valor.chave);
      return existente ? atualizar(nome, existente, valor) : inserir(nome, valor);
    });
    else if (this.method === 'PATCH') linhas.forEach(x => atualizar(nome, x, this.valores));
    else if (this.method === 'DELETE') dados[nome] = tabela(nome).filter(x => !linhas.includes(x));
    if (!this.campos && this.method !== 'GET') return resposta(null);
    linhas.sort((a, b) => {
      for (const [campo, { ascending = true, nullsFirst = !ascending }] of this.ordens) {
        const x = valorEm(nome, a, campo), y = valorEm(nome, b, campo);
        if (x === y) continue;
        if (x == null || y == null) return (x == null) === nullsFirst ? -1 : 1;
        return (x < y ? -1 : 1) * (ascending ? 1 : -1);
      }
      return 0;
    });
    const resultado = linhas.slice(this.de, this.ate).map(x => projetar(nome, x, this.campos || '*'));
    return resposta(structuredClone(this.unica ? resultado[0] ?? null : resultado));
  }
  then(ok, falha) { return Promise.resolve().then(() => this.executar()).then(ok, falha); }
}

async function rpc(nome, a) {
  if (nome === 'is_admin') return resposta(true);
  if (nome === 'crm_projeto_de_modelo') {
    const p = inserir('crm_projetos', { nome: a.p_nome, cliente_id: a.p_cliente, oportunidade_id: a.p_oportunidade, valor: a.p_valor, status: 'ativo', contrato_id: a.p_contrato, mes: a.p_mes });
    const modelo = a.p_estrutura ?? tabela('crm_modelos').find(m => m.id === a.p_modelo)?.estrutura ?? [];
    for (const [ordem, e] of modelo.entries()) {
      const etapa = inserir('crm_etapas', { projeto_id: p.id, titulo: e.titulo, orientacao: e.orientacao, consulta: Boolean(e.consulta), ordem: ordem + 1 });
      for (const [i, x] of (e.entregas || []).entries()) {
        const campos = typeof x === 'string' ? { titulo: x } : x;
        inserir('crm_entregas', { ...campos, ordem: i + 1, etapa_id: etapa.id, status: 'a_fazer', revisoes: 0 });
      }
    }
    return resposta(p.id);
  }
  if (nome === 'crm_dar_codigo') {
    const c = tabela('crm_clientes').find(x => x.id === a.p_cliente);
    if (c) return resposta(c.codigo ||= 'R' + String(tabela('crm_clientes').indexOf(c) + 1).padStart(3, '0'));
  }
  if (nome === 'crm_proposta_decidir') {
    const p = tabela('crm_propostas').find(x => x.id === a.p_proposta);
    if (p) {
      Object.assign(p, { status: a.p_status, aceite_em: agora(), motivo: a.p_motivo });
      return resposta({ ok: true });
    }
  }
  return { data: null, error: { message: limitado } };
}

const arquivos = new Map();
const storage = {
  async upload(caminho, arquivo) { arquivos.set(caminho, arquivo); return resposta({ path: caminho }); },
  async remove(caminhos) { caminhos.forEach(caminho => arquivos.delete(caminho)); return resposta([]); },
  async createSignedUrl(caminho) {
    const arquivo = arquivos.get(caminho);
    if (!arquivo) return { data: null, error: { message: limitado } };
    const signedUrl = URL.createObjectURL(arquivo);
    setTimeout(() => URL.revokeObjectURL(signedUrl), 60000);
    return resposta({ signedUrl });
  },
};
export const sb = {
  from: nome => new Consulta(nome),
  rpc,
  auth: {
    getSession: async () => resposta({ session: sessao }),
    refreshSession: async () => resposta({ session: sessao }),
    signOut: async () => resposta(null),
    mfa: {
      getAuthenticatorAssuranceLevel: async () => resposta({ currentLevel: 'aal2', nextLevel: 'aal2' }),
      listFactors: async () => resposta({ totp: [], all: [] }),
      enroll: async () => ({ error: { message: limitado } }),
    },
  },
  storage: { from: () => storage },
};

let conectado = true;
let agendas = { profissional: 'primary', pessoal: null, mostrar: [] };
const calendarios = [{ id: 'primary', nome: 'Rovya · Demonstração', principal: true, papel: 'owner' }];
const intervalo = parte => new Date(parte?.dateTime ?? parte?.date);
export async function servicoDemo(nome, acao, b) {
  if (nome === 'crm-google') {
    if (acao === 'desconectar') { conectado = false; return { ok: true }; }
    if (acao === 'listar' && !conectado) return { conectado, eventos: [] };
    if (acao === 'listar') return { conectado, email: conta, eventos: structuredClone(eventos.filter(e =>
      intervalo(e.start) < new Date(b.ate) && intervalo(e.end) > new Date(b.de))) };
    if (acao === 'agendas') return { faltam: [], config: structuredClone(agendas), lista: structuredClone(calendarios) };
    if (acao === 'salvar_agendas') { agendas = structuredClone(b.agendas); return { ok: true }; }
    if (acao === 'criar_agenda') { const id = crypto.randomUUID(); calendarios.push({ id, nome: b.nome || 'Pessoal', papel: 'owner' }); return { id }; }
    if (acao === 'status') return { conectado: true, email: conta };
    if (acao === 'contatos') return { contatos: [{ nome: 'Dora Lima', email: 'dora@livraria.example', empresa: 'Livraria Ponto', telefone: '' }] };
    if (acao === 'criar') {
      const e = { ...structuredClone(b.evento), id: crypto.randomUUID(), _agenda: b.agenda || 'primary', _tipo: b.agenda === agendas.pessoal ? 'pessoal' : 'profissional' };
      eventos.push(e);
      return structuredClone(e);
    }
    const i = eventos.findIndex(e => e.id === b?.id);
    if (acao === 'apagar') { if (i >= 0) eventos.splice(i, 1); return { ok: true }; }
    if (acao === 'editar' && i >= 0) return structuredClone(Object.assign(eventos[i], b.evento));
  }
  if (nome === 'crm-assistente' && acao === 'chat') {
    return { resposta: 'Na demonstração, você pode acompanhar os próximos contatos, os prazos das peças e as tarefas na tela Início.', acoes: [] };
  }
  if (nome === 'crm-portal' && acao === 'status') return { acesso: null };
  throw new Error(limitado);
}
