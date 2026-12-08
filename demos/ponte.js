// Ponte entre a demo (dentro do iframe) e o portfólio (overlay + passo a passo).
// Na demo: <script src="../ponte.js"></script> antes dos scripts do app.
//   demoAcao('lead-movido')        → avisa o portfólio que o visitante fez uma ação do passo a passo
//   demoAoIr(rota => { ... })      → o app registra como navegar quando o portfólio pede uma tela
// Fora de um iframe (demo aberta sozinha) tudo vira no-op.
(function () {
  var pai = window.parent !== window ? window.parent : null;
  var origem = location.origin;
  var aoIr = function (rota) { if (rota && rota.charAt(0) === '#') location.hash = rota; };
  function enviar(msg) { if (pai) pai.postMessage(Object.assign({ fonte: 'demo' }, msg), origem); }
  window.demoAcao = function (nome, dados) { enviar({ tipo: 'acao', nome: nome, dados: dados || null }); };
  window.demoAoIr = function (fn) { aoIr = fn; };
  window.addEventListener('message', function (e) {
    if (e.origin !== origem || !e.data || e.data.fonte !== 'portfolio') return;
    if (e.data.tipo === 'ir') aoIr(e.data.rota);
  });
  window.DEMO = true;
  // DOMContentLoaded: scripts do app (inclusive módulos) já rodaram e registraram demoAoIr; não espera fontes/imagens
  if (document.readyState !== 'loading') enviar({ tipo: 'pronto' });
  else document.addEventListener('DOMContentLoaded', function () { enviar({ tipo: 'pronto' }); });
})();
