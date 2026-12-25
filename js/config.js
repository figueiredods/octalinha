/** config.js — todos os valores ajustáveis do jogo. */
(function (g) {
  'use strict';
  const config = {
    VERSION: '1.5.0',
    /**
     * Formatos do tabuleiro ('#' = casa, '.' = vazio). Qualquer um tem de permitir linhas de 5 a 8 nas quatro
     * direções, como o quadrado original (verificado em tests/core.test.js). O primeiro é o de origem.
     */
    BOARDS: [
      { id: 'quadrado', rows: ['########', '########', '########', '########', '########', '########', '########', '########'] },
      { id: 'octogono', rows: ['...####...', '.########.', '.########.', '##########', '##########', '##########', '##########', '.########.', '.########.', '...####...'] },
      { id: 'trevo', rows: ['.###.###.', '####.####', '#########', '#########', '..##.##..', '#########', '#########', '####.####', '.###.###.'] },
      { id: 'ampulheta', rows: ['#########', '#########', '#########', '.#######.', '..#####..', '.#######.', '#########', '#########', '#########'] },
    ],
    LINE_MIN: 5,           // octógonos seguidos da mesma cor que formam uma linha (ver tests/simulacao.js)
    START_FILL: 0.25,      // parte do tabuleiro já ocupada quando o jogo começa (16 octógonos no quadrado)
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
    /**
     * Música de fundo. `classic`: entra na opção "Clássicas, à vez". Só gravações em domínio público ou CC0, com a
     * origem escrita em assets/musica/LICENCAS.md. Nomes em i18n.js (m_id).
     */
    MUSIC: [
      ...['luar', 'noturno', 'valsa', 'preludio', 'aria', 'manha', 'sinfonia'].map(id => ({ id, classic: true, file: `assets/musica/${id}.mp3` })),
      { id: 'octalinha', file: 'assets/marca/octalinha-musica.mp3' },
    ],
    MUSIC_LEVEL: 0.35,
    /** Prémios: um dia conta com `minMs` de jogo ativo, com ligação à Internet. Um atestado por cada `certDays` dias jogados; cada um justifica um dia de falta. */
    DAILY: { minMs: 10 * 60000, certDays: 12, certMax: 2 },
    /**
     * Roupas do Octávio, ganhas ao completar um dia com `streak` dias seguidos. As de época só nesse período:
     * `from`/`to` = [mês, dia], ou `easter` = dias em relação à Páscoa. Desenho em outfits.js.
     */
    OUTFITS: [
      { id: 'natal', streak: 3, from: [12, 1], to: [12, 26] },
      { id: 'anonovo', streak: 3, from: [12, 27], to: [1, 6] },
      { id: 'carnaval', streak: 3, easter: [-54, -46] },
      { id: 'pascoa', streak: 3, easter: [-14, 1] },
      { id: 'praia', streak: 3, from: [7, 1], to: [8, 31] },
      { id: 'halloween', streak: 3, from: [10, 15], to: [10, 31] },
      { id: 'marinheiro', streak: 7 },
      { id: 'pirata', streak: 14 },
      { id: 'coroa', streak: 30 },
    ],
    /** Ranking com alcunha, só para quem entra (ver supabase/ranking.sql). A chave é pública: só chama as funções do ranking. */
    RANKING: { url: '', key: '' },
    /** Com ranking: pontos enviados de `syncMs` em `syncMs` de jogo; sem resposta do servidor, nova tentativa a cada `retryMs`. */
    ONLINE: { syncMs: 60000, retryMs: 15000 },
    /** Campeonatos entre amigos: duração em semanas (acabam ao domingo). Convites novos: procurados ao abrir o menu, no máximo uma vez por `pollMs`, e a jogar de `playPollMs` em `playPollMs`. */
    FRIENDS: { weeks: [1, 2, 4], pollMs: 60000, playPollMs: 5 * 60000 },
    /** Novidades mostradas a todos no sino, da mais recente para a mais antiga. Textos em i18n.js, com o mesmo nome. */
    NEWS: ['news_150'],
    /** Páginas publicadas: na app, a privacidade abre aqui, no browser, e o jogo fica como está. */
    SITE: 'https://figueiredods.github.io/octalinha/',
    /** Métricas anónimas (ver supabase/metricas.sql). A chave é pública: só permite inserir. Vazio = não envia. */
    METRICS: { url: '', key: '' },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = config;
  else g.OL = Object.assign(g.OL || {}, { config });
})(typeof window !== 'undefined' ? window : globalThis);
