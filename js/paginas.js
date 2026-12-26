/** paginas.js — idioma das páginas de apoio e privacidade. Fora do HTML, porque a política de segurança (CSP) não deixa correr scripts embutidos. */
(function (g) {
  'use strict';
  const root = document.documentElement, all = s => document.querySelectorAll(s);
  /** Mostra a versão no idioma do jogo; os botões trocam só esta página. */
  function show(l) {
    all('main').forEach(m => { m.hidden = m.lang !== l; });
    root.lang = l; document.title = root.dataset[l]; g.scrollTo(0, 0);
  }
  all('[data-ver]').forEach(b => { b.onclick = e => { e.preventDefault(); show(b.dataset.ver); }; });
  // Privacidade aberta pelo jogo noutro separador: Voltar fecha-o e o jogo continua onde estava.
  all('a[href="index.html"]').forEach(a => { a.onclick = () => { if (!g.opener) return true; g.close(); return false; }; });
  const asked = new URLSearchParams(location.search).get('l');
  show(asked === 'en' ? 'en' : asked ? 'pt' : g.OL.i18n.lang());
})(window);
