/** storage.js — localStorage tolerante a falhas (modo privado, quota cheia, dados corrompidos). */
(function (g) {
  'use strict';
  const PREFIX = 'octalinha.';
  g.OL.storage = {
    get(key, fallback) {
      try { const v = JSON.parse(localStorage.getItem(PREFIX + key)); return v === null ? fallback : v; }
      catch (e) { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* sem espaço */ } },
  };
})(window);
