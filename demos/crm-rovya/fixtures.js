const agora = new Date().toISOString();
const dia = (n = 0) => new Date(Date.now() + n * 864e5).toLocaleDateString('sv');
const mes = dia().slice(0, 7);
const estrutura = [{ titulo: 'Conteúdo editorial', orientacao: 'Organizar o calendário da campanha.', entregas: ['Calendário editorial', 'Carrossel da semana'] }];

export const dados = {
  crm_clientes: [
    { id: 'c1', codigo: 'R001', nome: 'Marina Alves', empresa: 'Padaria Bom Grão', email: 'marina@bomgrao.example', origem: 'Indicação', onboarding: [{ item: 'Briefing recebido', feito: true }, { item: 'Confirmar acessos', feito: false }, { item: 'Agendar encontro inicial', feito: false }] },
    { id: 'c2', codigo: 'R002', nome: 'Joana Prado', empresa: 'Casa Ipê', email: 'joana@casaipe.example', origem: 'Site' },
    { id: 'c3', codigo: 'R003', nome: 'Rui Nunes', empresa: 'Estúdio Vento', email: 'rui@estudiovento.example', origem: 'Indicação' },
    { id: 'c4', nome: 'Luiza Reis', empresa: 'Oficina Nuvem', email: 'luiza@oficinanuvem.example', origem: 'Site' },
  ],
  crm_oportunidades: [
    { id: 'o1', cliente_id: 'c1', titulo: 'Campanha de fim de semana', etapa: 'contato', valor: 2400, proximo_passo: 'Apresentar pacote de conteúdo', proximo_em: dia(1) },
    { id: 'o2', cliente_id: 'c2', titulo: 'Identidade da coleção', etapa: 'ganho', valor: 3600, fechado_em: agora },
    { id: 'o3', cliente_id: 'c3', titulo: 'Vídeos da nova coleção', etapa: 'proposta', valor: 3000, proximo_passo: 'Confirmar o escopo', proximo_em: dia(3) },
    { id: 'o4', cliente_id: 'c4', titulo: 'Site da oficina', etapa: 'diagnostico', valor: 4500, proximo_passo: 'Revisar referências', proximo_em: dia(2) },
  ],
  crm_interacoes: [
    { id: 'i1', cliente_id: 'c1', tipo: 'mensagem', data: dia(-1), titulo: 'Referências da campanha', resumo: 'Marina enviou referências para a campanha da vitrine.' },
    { id: 'i2', cliente_id: 'c1', tipo: 'reuniao', data: dia(-4), titulo: 'Conversa inicial', resumo: 'Definimos os produtos que vão aparecer na campanha.' },
  ],
  crm_servicos: [
    { id: 's1', codigo: 'SV01', nome: 'Conteúdo mensal', categoria: 'Conteúdo', descricao: 'Calendário editorial e peças para redes sociais.', preco: 2400, ativo: true },
    { id: 's2', codigo: 'SV02', nome: 'Identidade visual', categoria: 'Design', descricao: 'Marca e guia visual.', preco: 3600, ativo: true },
  ],
  crm_propostas: [
    { id: 'pp1', grupo: 'g1', versao: 1, cliente_id: 'c3', oportunidade_id: 'o3', titulo: 'Vídeos da nova coleção', status: 'enviada', validade: dia(12), enviada_em: dia(-2), itens: [{ nome: 'Roteiro e edição', qtd: 1, preco: 3000 }], desconto: 0, valor: 3000, corpo: '## Escopo\nProdução de três vídeos curtos para a coleção.' },
    { id: 'pp2', grupo: 'g2', versao: 1, cliente_id: 'c2', oportunidade_id: 'o2', titulo: 'Identidade da coleção', status: 'aceita', validade: dia(7), aceite_em: agora, itens: [{ servico_id: 's2', nome: 'Identidade visual', qtd: 1, preco: 3600 }], desconto: 0, valor: 3600, corpo: '## Entrega\nMarca e guia de aplicação para a coleção.' },
  ],
  crm_contratos: [
    { id: 'k1', cliente_id: 'c1', projeto_id: 'pr1', titulo: 'Conteúdo mensal', tipo: 'recorrente', inicio: dia(-15), fim: dia(75), valor_mensal: 2400, posts_mes: 6, ajustes_inclusos: 2, aviso_dias: 15, status: 'vigente' },
    { id: 'k2', cliente_id: 'c2', proposta_id: 'pp2', projeto_id: 'pr2', titulo: 'Identidade da coleção', tipo: 'avulso', inicio: dia(-8), fim: dia(30), valor_avulso: 3600, aviso_dias: 10, status: 'vigente' },
  ],
  crm_projetos: [
    { id: 'pr1', cliente_id: 'c1', contrato_id: 'k1', nome: 'Conteúdo da Padaria Bom Grão', status: 'ativo', valor: 2400, mes, entrega_prevista: dia(14) },
    { id: 'pr2', cliente_id: 'c2', contrato_id: 'k2', oportunidade_id: 'o2', nome: 'Identidade da Casa Ipê', status: 'ativo', valor: 3600, entrega_prevista: dia(24) },
  ],
  crm_etapas: [
    { id: 'e1', projeto_id: 'pr1', ordem: 1, titulo: 'Conteúdo editorial', orientacao: 'Organizar o calendário da campanha.', consulta: false },
    { id: 'e2', projeto_id: 'pr2', ordem: 1, titulo: 'Sistema visual', orientacao: 'Preparar aplicações para a coleção.', consulta: false },
  ],
  crm_entregas: [
    { id: 'x1', etapa_id: 'e1', titulo: 'Carrossel da semana', status: 'revisao', formato: 'Carrossel', revisoes: 2, prazo: dia(2), texto: 'Carrossel sobre os pães da estação.' },
    { id: 'x2', etapa_id: 'e1', titulo: 'Calendário editorial', status: 'aprovado', formato: 'PDF / documento', revisoes: 1, prazo: dia(1), aprovado_em: agora },
    { id: 'x3', etapa_id: 'e1', titulo: 'Fotos do balcão', status: 'a_fazer', formato: 'Post feed', revisoes: 0, prazo: dia(6) },
    { id: 'x4', etapa_id: 'e2', titulo: 'Guia de aplicação', status: 'produzindo', formato: 'PDF / documento', revisoes: 0, prazo: dia(9) },
    { id: 'x5', etapa_id: 'e2', titulo: 'Paleta da coleção', status: 'enviado', formato: 'Apresentação', revisoes: 0, enviado_em: agora, prazo: dia(4) },
  ],
  crm_tarefas: [
    { id: 't1', titulo: 'Conferir briefing da Padaria', status: 'a_fazer', prioridade: 'alta', cliente_id: 'c1', projeto_id: 'pr1', prazo: dia() },
    { id: 't2', titulo: 'Selecionar referências de embalagem', status: 'fazendo', prioridade: 'media', cliente_id: 'c2', projeto_id: 'pr2', prazo: dia(2) },
    { id: 't3', titulo: 'Organizar fotos de produto', status: 'feita', prioridade: 'baixa', cliente_id: 'c1', projeto_id: 'pr1', concluida_em: dia(-1) },
  ],
  crm_parcelas: [
    { id: 'p1', descricao: 'Mensalidade de conteúdo', valor: 2400, vencimento: dia(4), pago_em: null, forma: 'Pix', tipo: 'receita', categoria: 'Mensalidade', cliente_id: 'c1', projeto_id: 'pr1', contrato_id: 'k1' },
    { id: 'p2', descricao: 'Entrada da identidade', valor: 1800, vencimento: dia(-3), pago_em: dia(-3), forma: 'Pix', tipo: 'receita', categoria: 'Projeto', cliente_id: 'c2', projeto_id: 'pr2', contrato_id: 'k2' },
    { id: 'p3', descricao: 'Prova gráfica', valor: 200, vencimento: dia(6), pago_em: null, forma: 'Pix', tipo: 'despesa', categoria: 'Produção' },
  ],
  crm_modelos: [
    { id: 'm1', tipo: 'projeto', titulo: 'Campanha editorial', corpo: 'Estrutura para uma campanha de conteúdo.', estrutura },
    { id: 'm2', tipo: 'proposta', titulo: 'Proposta de campanha', corpo: '## Escopo\nProposta para {{empresa}}.' },
  ],
};

for (const rows of Object.values(dados)) {
  for (const [i, row] of rows.entries()) {
    row.criado_em ??= agora;
    row.atualizado_em ??= agora;
    row.ordem ??= i + 1;
  }
}

export const eventos = [
  compromisso('g1', 'Revisão editorial · Padaria Bom Grão', 'c1', 0, '14:00', '14:30'),
  compromisso('g2', 'Apresentação de identidade · Casa Ipê', 'c2', 1, '10:00', '11:00'),
];

function compromisso(id, summary, cliente, n, inicio, fim) {
  return { id, summary, _agenda: 'primary', _tipo: 'profissional',
    start: { dateTime: dia(n) + 'T' + inicio + ':00-03:00' },
    end: { dateTime: dia(n) + 'T' + fim + ':00-03:00' },
    extendedProperties: { private: { crm_cliente: cliente } } };
}
