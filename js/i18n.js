/**
 * i18n.js — idioma do jogo: português ('pt') ou inglês americano ('en').
 * Os textos fixos em português estão no index.html, nos elementos com data-t (ou data-t-label para aria-label);
 * aqui fica a tradução desses textos e, nas duas línguas, os que o jogo escreve.
 */
(function (g) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const LOCALE = { pt: 'pt-PT', en: 'en-US' };
  const TEXT = {
    pt: {
      ad: 'Publicidade', points: 'Pontos', record: 'RECORDE', newRecord: 'RECORDE!',
      level: n => `Nível ${n}`, levelNote: (n, c) => `Nível ${n}: ${c} cores`, levelLabel: (n, c) => `Nível ${n}, ${c} cores`,
      live: p => `${p} pontos`, resume: 'Continuar', resumeWith: p => `Continuar com ${p} pontos`, play: 'Jogar', newGame: 'Começar novo jogo',
      tide: 'Maré cheia!', wave: 'Onda!', triple: 'Tripla!', double: 'Dupla!', diagonal: 'Diagonal!', streak: n => `Série ×${n}`, freed: 'Linha livre!', levelUp: n => `Nível ${n}!`,
      overTitle: 'Fim do jogo', stuckTitle: 'Nenhuma peça cabe',
      overText: (n, p) => `Ficaste sem jogadas pela ${n}.ª vez, com ${p} pontos. O Octávio já tem outro tabuleiro pronto para ti!`,
      stuckAd: 'O Octávio pode libertar uma linha à tua escolha, se vires um anúncio até ao fim. Os teus pontos continuam.',
      stuckOffline: 'Sem ligação à Internet não há anúncio para libertar uma linha. Podes começar um jogo novo.',
      lastHelp: 'É a última ajuda: se voltares a ficar sem jogadas, o jogo acaba.', helpLeft: n => `Podes pedir ajuda ${n} vezes neste jogo.`,
      adLoading: 'A carregar o anúncio…', adLeft: s => `Faltam ${s} s`,
      offerText: (p, n, c) => `Fizeste ${p} pontos no nível ${n}. O nível ${n + 1} junta mais uma cor: passam a ser ${c}. O tabuleiro e os pontos continuam.`,
      goUp: n => `Subir para o nível ${n}`, stay: n => `Ficar no nível ${n}`,
    },
    en: {
      ad: 'Advertisement', points: 'Points', record: 'RECORD', newRecord: 'RECORD!',
      level: n => `Level ${n}`, levelNote: (n, c) => `Level ${n}: ${c} colors`, levelLabel: (n, c) => `Level ${n}, ${c} colors`,
      live: p => `${p} points`, resume: 'Continue', resumeWith: p => `Continue with ${p} points`, play: 'Play', newGame: 'Start a new game',
      tide: 'High tide!', wave: 'Wave!', triple: 'Triple!', double: 'Double!', diagonal: 'Diagonal!', streak: n => `Streak ×${n}`, freed: 'Line cleared!', levelUp: n => `Level ${n}!`,
      overTitle: 'Game over', stuckTitle: 'No piece fits',
      overText: (n, p) => `You ran out of moves ${n} times and finished with ${p} points. Octávio already has another board ready for you!`,
      stuckAd: 'Octávio can clear a line of your choice if you watch an ad to the end. You keep your points.',
      stuckOffline: 'Without an Internet connection there is no ad to clear a line. You can start a new game.',
      lastHelp: 'This is your last help: if you run out of moves again, the game ends.', helpLeft: n => `You can ask for help ${n} times in this game.`,
      adLoading: 'Loading the ad…', adLeft: s => `${s} s left`,
      offerText: (p, n, c) => `You scored ${p} points on level ${n}. Level ${n + 1} adds one more color, making ${c}. You keep your board and your points.`,
      goUp: n => `Go up to level ${n}`, stay: n => `Stay on level ${n}`,
      // textos fixos do index.html
      board: 'Game board', menu: 'Menu', freeHint: 'Tap the line you want to clear', row: 'Horizontal', col: 'Vertical',
      pickLevel: 'Choose a level', help: 'How to play', options: 'Options', sound: 'Sounds', music: 'Music', vibration: 'Vibration',
      offers: 'Suggest moving up a level', stats: 'Send anonymous statistics', statsNote: 'Only used to improve the game. No personal information.',
      adPrivacy: 'Ad choices', age: 'For ages 16 and up', privacy: 'Privacy',
      help1: 'Drag a piece from the top into an empty space. Tap it to rotate it.',
      help2: 'Make lines of 5 of the same color: horizontal, vertical, or diagonal. Diagonals are worth a little more.',
      help3: 'With 6 in a line, those of the same color touching it go too. With 7, every one of that color goes.',
      help4: 'If no piece fits, an optional ad clears a line. The 3rd time you run out of moves, the game ends.',
      consentT: 'Will you help improve the game?',
      consent1: 'The statistics are only used to understand and improve the game: level, points, moves, playing time, and ads shown.',
      consent2: 'They are anonymous. We do not collect your name, email, location, or any other personal information. They are only sent if you accept.',
      yes: 'Accept', no: 'Do not accept', consentNote: 'You can change this in the menu options.', more: 'Learn more',
      offerT: 'Want one more color?', offerNote: 'If you stay, we will not ask again. You can turn this back on in the menu.',
      watchAd: 'Watch an ad and clear a line', adClose: 'Close without clearing the line', adDone: 'Clear a line',
    },
  };
  /** Escolha guardada; sem ela, inglês só em aparelhos em inglês. A v1.3 também gravava 'en-US'. */
  const pick = (saved, device) => (/^(pt|en)\b/i.test(saved || device || '') ? (saved || device).slice(0, 2).toLowerCase() : 'pt');
  if (node) { module.exports = { TEXT, pick }; return; }

  const { storage } = g.OL, all = s => [...document.querySelectorAll(s)];
  let lang = pick(storage.get('idioma', null), navigator.language);
  const t = (key, ...a) => { const s = TEXT[lang][key]; return typeof s === 'function' ? s(...a) : s; };
  const fixed = all('[data-t]'), labels = all('[data-t-label]');
  for (const e of fixed) TEXT.pt[e.dataset.t] = e.textContent;
  for (const e of labels) TEXT.pt[e.dataset.tLabel] = e.getAttribute('aria-label');
  function apply() {
    document.documentElement.lang = lang;
    for (const e of fixed) e.textContent = t(e.dataset.t);
    for (const e of labels) e.setAttribute('aria-label', t(e.dataset.tLabel));
  }
  function set(l) { if (!LOCALE[l]) return; lang = l; storage.set('idioma', l); apply(); }
  apply();
  g.OL.i18n = { t, set, lang: () => lang, num: n => n.toLocaleString(LOCALE[lang]),
    slogan: camp => (lang === 'en' && camp.sloganEn) || camp.slogan, video: camp => (lang === 'en' && camp.videoUrlEn) || camp.videoUrl };
})(typeof window !== 'undefined' ? window : globalThis);
