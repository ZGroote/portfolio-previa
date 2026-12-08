// Carrega a réplica (módulo + style.css da pasta). Contrato em replicas/CONTRATO.md.
const cache = new Map();
export function carregar(slug) {
  // sistema com demo = o produto real num iframe (demos/CONTRATO.md); sem demo = réplica antiga
  const s = sistemas.find(x => x.slug === slug);
  if (s?.demo && !cache.has(slug)) cache.set(slug, import('../demos/embutir.js').then(m => m.criarDemo({ slug, nome: s.nome, ...s.demo })));
  if (!cache.has(slug)) {
    const base = new URL(`./${slug}/`, import.meta.url);
    if (!document.querySelector(`link[data-replica="${slug}"]`)) {
      const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL('style.css', base).href });
      l.dataset.replica = slug;
      document.head.append(l);
    }
    cache.set(slug, import(new URL('index.js', base).href).catch(e => { cache.delete(slug); throw e; }));
  }
  return cache.get(slug);
}

export const buscar = slug => sistemas.find(s => s.slug === slug)
  // réplica de teste do motor, só em desenvolvimento
  ?? (slug === '_teste' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)
    ? { slug, nome: 'Réplica de teste', setor: 'Teste do motor', antes: 'Sem motor de tour.', depois: 'Tour funcionando nos 3 temas.' }
    : undefined);

// Registro dos sistemas mostrados no portfólio, na ordem da IA.
// Sistema novo = pasta replicas/<slug>/ + uma entrada aqui. O layout não muda.
// TODO(João): revisar os textos de antes/depois.
export const sistemas = [
  {
    slug: 'crm-rovya', nome: 'CRM de gestão', cliente: 'Rovya', setor: 'Agência criativa', ecossistema: 'Rovya',
    antes: 'O negócio inteiro espalhado em documentos, Words e planilhas.',
    depois: 'Clientes, propostas, contratos, produção e financeiro num lugar só.',
    demo: { passos: [
      { dica: 'Arraste a Padaria Bom Grão de Primeiro contato para Proposta enviada.', rota: '#/funil', acao: 'lead-movido' },
      { dica: 'Em Clientes, abra a ficha de Marina Alves, da Padaria Bom Grão.', rota: '#/clientes', acao: 'ficha-aberta' },
      { dica: 'Em Produção, mova o Carrossel da semana de Em revisão para Aprovado.', rota: '#/producao', acao: 'peca-aprovada' },
      { dica: 'Marque Conferir briefing da Padaria como concluída.', rota: '#/tarefas', acao: 'tarefa-concluida' },
    ] },
  },
  {
    slug: 'industrial', nome: 'Manutenção Industrial', setor: 'Indústria',
    antes: 'Horímetro e chamados no papel; o gestor só sabia estando na fábrica.',
    depois: 'O operador registra pelo celular e o gestor acompanha de qualquer lugar.',
    demo: { celular: true, passos: [
      { dica: 'Escaneie o QR de demonstração para abrir a ficha do torno.', rota: '#/operador/scan?context=info', acao: 'maquina-aberta' },
      { dica: 'Digite 1256 no horímetro e registre a leitura.', rota: '#/operador/horimetro/torno-02', acao: 'horimetro-salvo' },
      { dica: 'Descreva o problema do torno, informe o horímetro e envie a solicitação.', rota: '#/operador/request?machineId=torno-02', acao: 'chamado-aberto' },
      { dica: 'Agora você é o mecânico: toque em Aprovar e depois em Fila Automática para encaminhar o chamado.', rota: '#/mecanico/pending', acao: 'chamado-recebido' },
    ] },
  },
  {
    slug: 'conecta', nome: 'Conecta Imóveis 3D', setor: 'Mercado imobiliário',
    antes: 'O comprador não entendia a planta 2D de um prédio que ainda não existe.',
    depois: 'Prédio 3D navegável: toca no apartamento, vê a planta e já demonstra interesse.',
    demo: { passos: [
      { dica: 'Arraste a maquete para girar o empreendimento.', rota: 'maquete', acao: 'predio-girado' },
      { dica: 'Toque num apartamento verde (disponível) para abrir a ficha dele.', rota: 'maquete', acao: 'apartamento-selecionado' },
      { dica: 'Na ficha, abra a planta do apartamento.', rota: 'ficha', acao: 'planta-aberta' },
      { dica: 'Gostou? Demonstre interesse: o contato já vai com o apartamento escolhido.', rota: 'ficha', acao: 'contato-enviado' },
    ] },
  },
  {
    slug: 'figurinhas-rovya', nome: 'App de Figurinhas', cliente: 'Rovya', setor: 'Agência criativa', ecossistema: 'Rovya',
    antes: 'Figurinhas personalizadas dependiam de loja de apps.',
    depois: 'Pacotes exclusivos por cliente, instalados pelo navegador e entregues por link.',
    demo: { celular: true, passos: [
      // só o app do cliente (o que a pessoa recebe), sem a área da agência
      { dica: 'Toque em Black Friday para ver as figurinhas da campanha.', acao: 'categoria-filtrada' },
      { dica: 'Toque numa figurinha para copiá-la. Depois é só colar no story.', acao: 'figurinha-copiada' },
      { dica: 'Abra Como usar para ver o passo a passo no Instagram.', acao: 'ajuda-aberta' },
    ] },
  },
  {
    slug: 'site-rovya', nome: 'Site institucional', cliente: 'Rovya', setor: 'Agência criativa', ecossistema: 'Rovya',
    antes: 'Captação de clientes sem um canal próprio.',
    depois: 'Site com agenda ligada direto ao CRM da agência.',
    demo: { passos: [
      // sem rota: abre no topo para o vídeo de entrada tocar (qualquer rolagem pula o vídeo)
      { dica: 'Assista à entrada, role até o Método e abra Entender para ver como a Rovya começa o trabalho.', acao: 'servico-aberto' },
      { dica: 'Toque em Quero posicionar minha marca para abrir a agenda.', rota: '#topo', acao: 'cta-principal' },
      { dica: 'Escolha um dia e um horário, preencha dados fictícios e confirme a conversa.', rota: 'agendar.html', acao: 'horario-reservado' },
    ] },
  },
];
