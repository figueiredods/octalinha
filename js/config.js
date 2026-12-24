/** config.js — todos os valores ajustáveis do jogo. */
(function (g) {
  'use strict';
  const config = {
    VERSION: '1.4.0',
    SIZE: 8,               // tabuleiro SIZE x SIZE
    LINE_MIN: 5,           // octógonos seguidos da mesma cor que formam uma linha (ver tests/simulacao.js)
    START_CELLS: 16,       // octógonos já colocados quando o jogo começa
    ECHO: 0.6,             // parte das peças novas que repete uma cor já presente no tabuleiro (medido em tests/simulacao.js)
    TRAY: 3,               // peças disponíveis em simultâneo
    MAX_BLOCKS: 3,         // à 3.ª vez sem jogadas o jogo acaba (antes disso, um anúncio liberta uma linha)
    // Pontos
    POINTS_CELL: 10,       // por octógono numa linha horizontal ou vertical
    DIAGONAL_FACTOR: 1.2,  // a diagonal vale um pouco mais (+20%)
    TOUCH_LINE: 6,         // com esta linha saem também os octógonos da mesma cor que lhe tocam
    SWEEP_LINE: 7,         // com esta (ou maior) saem todos os da mesma cor no tabuleiro
    // Níveis: a dificuldade vem apenas do número de cores.
    // `goal` = pontos feitos dentro do nível para aparecer a proposta de subida.
    LEVELS: [
      { colors: 3, goal: 1000 },
      { colors: 4, goal: 1200 },
      { colors: 5, goal: 1400 },
      { colors: 6, goal: 1600 },
      { colors: 7, goal: 1800 },
      { colors: 8, goal: Infinity },
    ],
    // Letreiro (ms)
    LED_RECORD_MS: 6000,
    LED_BRAND_MS: 3500,
    ADS_PER_CAMPAIGN: 2,   // passagens no letreiro antes de mudar de marca
    // Símbolo da marca em partículas (ms). Fica sempre visível tempo suficiente para ser
    // reconhecido: abaixo de ~500 ms passaria a publicidade subliminar, que é proibida.
    SYMBOL_HOLD_MS: 900,
    PLACEMENT_MS: 6500,    // duração do product placement junto aos pontos
    PLACEMENT_GAP_MS: 12000,
    // Octávio (ms sem pegar em peças)
    DROWSY_MS: 15000, SLEEP_MS: 24000,
    /**
     * Anúncio com recompensa (libertar uma linha).
     *  provider 'casa'   mostra a campanha ativa de campaigns.js, dentro do jogo
     *           'admob'  usa a AdMob nas apps Android/iOS; no browser continua a usar 'casa'
     * Os IDs abaixo são os de TESTE da Google. Clicar em anúncios reais próprios suspende a conta:
     * manter `testing: true` até publicar.
     */
    ADS: {
      provider: 'casa', testing: true, houseMs: 6000,
      rewarded: { android: 'ca-app-pub-3940256099942544/5224354917', ios: 'ca-app-pub-3940256099942544/1712485313' },
    },
    /** Métricas anónimas (ver supabase/metricas.sql). A chave é pública: só permite inserir. Vazio = não envia. */
    METRICS: { url: '', key: '' },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = config;
  else g.OL = Object.assign(g.OL || {}, { config });
})(typeof window !== 'undefined' ? window : globalThis);
