(() => {
  // Pacote público da Rovya (pacote_publico('rovya')) em 2026-11-29: as 10 iniciais + as 9 que ela cadastrou
  const lista = [["Bom dia", "Rotina", "stickers/rovya/bom-dia.png"], ["Boa noite", "Rotina", "stickers/rovya/boa-noite.png"], ["Pausa para o café", "Rotina", "stickers/rovya/pausa-cafe.png"], ["Por aqui, trabalhando", "Trabalho", "stickers/rovya/por-aqui-trabalhando.png"], ["Reunião agendada", "Trabalho", "stickers/rovya/reuniao-agendada.png"], ["Planejamento em andamento", "Trabalho", "stickers/rovya/planejamento.png"], ["Projeto em desenvolvimento", "Trabalho", "stickers/rovya/projeto.png"], ["Conteúdo novo no ar", "Novidades", "stickers/rovya/conteudo-novo.png"], ["Novidades em breve", "Novidades", "stickers/rovya/novidades.png"], ["Rovya Creative", "Marca", "stickers/rovya/rovya-logo.png"], ["Black", "Black Friday", "stickers/rovya/15dc28b7-8d1f-4373-867b-186fcca129a2.png"], ["Promoção", "Black Friday", "stickers/rovya/584e078b-51de-4dcb-b0d3-c14165723e33.png"], ["Black", "Black Friday", "stickers/rovya/5f7c16f8-cb4f-4b7b-b707-a622bd6316e0.png"], ["Black", "Black Friday", "stickers/rovya/6b336fad-2770-4ec3-8a29-bbf280380a49.png"], ["Feedback", null, "stickers/rovya/5022e860-71e8-48ab-942a-1fbda540322c.png"], ["Hora da Organização", "Rotina", "stickers/rovya/4eb844d8-8e77-4c77-90d3-f72d306fade0.png"], ["Novidades", "Trabalho", "stickers/rovya/fd4f7163-ea21-4916-b852-f98e58c06c09.png"], ["Novidades 2", "Trabalho", "stickers/rovya/62f2f5c9-4e49-4e61-82be-ad2cf9c162dd.png"], ["Bom Dia com Café e Coração", null, "stickers/rovya/c60f0889-4d67-4886-bbf5-fad6d3dd546b.png"]];
  const cats = [...new Set(lista.map(x => x[1]).filter(Boolean))];
  const figuras = lista.map(([nome, categoria, arquivo], i) => ({ id:i+1, pacote:'rovya', nome, categoria, arquivo }));
  const tabelas = {
    figurinhas: figuras,
    pacotes: [{ id:'rovya', nome:'Rovya Creative' }],
    categorias: cats.map((nome, i) => ({ id:i+1, nome })),
  };
  const arquivos = new Map();
  const sessao = crypto.randomUUID();
  let ultimoId = figuras.length;
  const ok = data => ({ data, error:null });
  const canal = new BroadcastChannel('demo-figurinhas-rovya');
  const eAdmin = location.pathname.endsWith('/admin.html');
  const pacote = id => {
    const p = tabelas.pacotes.find(x => x.id === id);
    if (!p) return null;
    return { nome:p.nome, figurinhas:figuras.filter(f => f.pacote === id).map(f => ({ ...f, blob:arquivos.get(f.arquivo) })) };
  };

  if (eAdmin) canal.addEventListener('message', ({ data }) => {
    if (data?.tipo === 'ler' && data.sessao === sessao) {
      canal.postMessage({ tipo:'pacote', pedido:data.pedido, pacote:pacote(data.id) });
    }
  });

  async function buscar(id) {
    const chave = new URLSearchParams(location.search).get('demo');
    if (!chave) return pacote(id);
    return new Promise(resolve => {
      const pedido = crypto.randomUUID();
      const liberar = valor => { clearTimeout(timer); canal.removeEventListener('message', receber); resolve(valor); };
      const receber = ({ data }) => {
        if (data?.tipo !== 'pacote' || data.pedido !== pedido) return;
        const p = data.pacote;
        if (p) for (const f of p.figurinhas) if (f.blob) f.arquivo = URL.createObjectURL(f.blob);
        liberar(p);
      };
      const timer = setTimeout(() => liberar(id === 'rovya' ? pacote(id) : null), 800);
      canal.addEventListener('message', receber);
      canal.postMessage({ tipo:'ler', sessao:chave, id, pedido });
    });
  }

  function consulta(nome) {
    const tabela = tabelas[nome];
    let filtro = () => true, operacao = 'ler', valor, head = false;
    const q = {
      select(_, o) { head = Boolean(o?.head); return q; },
      order() { return q; },
      eq(k, v) { filtro = x => x[k] === v; return q; },
      insert(x) { operacao = 'criar'; valor = x; return q; },
      update(x) { operacao = 'editar'; valor = x; return q; },
      delete() { operacao = 'apagar'; return q; },
      then(resolve, reject) {
        return Promise.resolve().then(() => {
          const linhas = tabela.filter(filtro);
          if (operacao === 'criar') tabela.push({ id:++ultimoId, ...valor });
          if (operacao === 'editar') linhas.forEach(x => Object.assign(x, valor));
          if (operacao === 'apagar') {
            for (const x of linhas) {
              tabela.splice(tabela.indexOf(x), 1);
              if (nome === 'categorias') figuras.filter(f => f.categoria === x.nome).forEach(f => f.categoria = null);
            }
          }
          return head ? { ...ok(null), count:linhas.length } : ok(structuredClone(linhas));
        }).then(resolve, reject);
      },
    };
    return q;
  }

  async function png(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error('Imagem indisponível');
    const blob = await r.blob();
    if (blob.type === 'image/png') return blob;
    const objectUrl = URL.createObjectURL(blob);
    try {
      const img = new Image(); img.src = objectUrl; await img.decode();
      const tela = document.createElement('canvas');
      tela.width = tela.height = 384;
      tela.getContext('2d').drawImage(img, 0, 0, 384, 384);
      return await new Promise((resolve, reject) => tela.toBlob(b => b ? resolve(b) : reject(new Error('PNG indisponível')), 'image/png'));
    } finally { URL.revokeObjectURL(objectUrl); }
  }

  window.demoStickers = {
    sessao, buscar, png,
    sb: { from:consulta, storage:{ from:() => ({
      async upload(caminho, blob) { arquivos.set(caminho, blob); return ok(null); },
      async remove(urls) {
        for (const url of urls) { arquivos.delete(url); URL.revokeObjectURL(url); }
        return ok(null);
      },
      getPublicUrl(caminho) {
        const blob = arquivos.get(caminho), url = URL.createObjectURL(blob);
        arquivos.delete(caminho); arquivos.set(url, blob);
        return { data:{ publicUrl:url } };
      },
    }) } },
  };
})();
