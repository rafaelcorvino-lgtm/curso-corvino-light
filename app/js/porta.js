/* Porta do simulador. Aberto direto no navegador, so entra quem ja digitou a
 * senha em /tocar/ (ou a senha do curso). Dentro das aulas (iframe do proprio
 * site) e no programa de Windows (Tauri) passa direto.
 * Nao e seguranca de verdade: evita uso casual e link compartilhado. */
(function () {
  if (window.__TAURI_INTERNALS__) return;
  try { if (window.top !== window && window.top.location.host === location.host) return; } catch (e) { /* outro site */ }
  try {
    if (localStorage.getItem('corvino_simulador_v1')) return;
    if (localStorage.getItem('corvino_auth_v1') === 'f728ccbd2e02cef82283d8d7fd1a9e0a604e1b7006911449230db088a7a17c05') return; // senha atual do curso
  } catch (e) { /* sem armazenamento */ }
  window.stop();
  location.replace('../tocar/?antigo=1');
})();
