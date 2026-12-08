(() => {
  const horarios = [];
  const reservas = new Set();
  const contatos = [];
  for (let n = 1; n <= 14; n++) {
    const data = new Date(Date.now() + n * 86400000);
    const dia = data.toLocaleDateString('sv', { timeZone:'America/Sao_Paulo' });
    const semana = new Date(dia + 'T12:00:00-03:00').getUTCDay();
    if (semana === 0 || semana === 6) continue;
    for (const hora of [10, 14, 16]) {
      const inicio = new Date(dia + 'T' + hora + ':00:00-03:00');
      horarios.push({ inicio:inicio.toISOString(), fim:new Date(+inicio + 3600000).toISOString() });
    }
  }
  async function chamar(dados) {
    if (dados.acao === 'horarios') return { horarios:horarios.filter(h => !reservas.has(h.inicio)) };
    if (dados.acao === 'contato') {
      if (!dados.site) contatos.push(structuredClone(dados));
      return { ok:true };
    }
    const horario = horarios.find(h => h.inicio === dados.inicio);
    if (dados.acao !== 'reservar' || !horario || reservas.has(horario.inicio)) {
      throw Object.assign(new Error('Horário indisponível. Escolha outro.'), { status:409 });
    }
    reservas.add(horario.inicio);
    return { ...horario, meet:null };
  }
  function protegerLink(e) {
    const a = e.target.closest('a[href]');
    if (!a || !/^https?:/.test(a.protocol) || a.origin === location.origin) return;
    e.preventDefault();
    const msg = document.createElement('span');
    msg.setAttribute('role','status');
    msg.textContent = 'Link externo indisponível na demonstração.';
    a.after(msg);
    setTimeout(() => msg.remove(), 3000);
  }
  document.addEventListener('click', protegerLink, true);
  document.addEventListener('auxclick', protegerLink, true);
  window.rovyaMemoria = { chamar };
})();