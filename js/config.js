/** config.js — todos os valores ajustáveis do jogo. */
(function (g) {
  'use strict';
  /**
   * Fase de testes: nada à venda, rondas de um dia e as vantagens do Super Apoiante abertas a todos (CLUB.trial). As outras roupas ganham-se como no lançamento.
   * **No lançamento passa a false**, junto com `select ranking.lancar();` no servidor.
   */
  const TESTS = true;
  /** Venda do Super Apoiante. Na fase de testes, true só para experimentar a compra no teste interno, nunca para o teste fechado; no lançamento fica sempre ligada. */
  const SALE = false;
  const config = {
    VERSION: '1.25.2', TESTS,
    /**
     * Formatos do tabuleiro ('#' = casa, '.' = vazio). Qualquer um tem de permitir linhas de 5 a 8 nas quatro
     * direções, como o quadrado original (verificado em tests/core.test.js). O primeiro é o principal; estão por ordem de dificuldade, que é também a do menu.
     * `points`: multiplica os pontos. A ordem dos `points` dá também a dificuldade mostrada no menu, de 1 a 4 Octávios (core.difficulty).
     * Em cada nível, a parte das jogadas que fazem linha tem de descer por essa ordem: octógono, quadrado, ampulheta, trevo. Mexeu em
     * algum valor? Medir os quatro com: node tests/simulacao.js 20000 5 [tabuleiro].
     * Valores próprios de cada um, do nível 1 ao 6 (mais difícil: menos `echo`, mais `big`, mais `fill` e `refill`):
     * `echo` = parte das peças novas que repete uma cor já presente no tabuleiro; `big` = peso das peças de 4 octógonos;
     * `fill` = parte do tabuleiro ocupada no começo; `refill` = depois de uma linha, com esta parte (ou menos) ocupada,
     * entram octógonos novos até `fill`.
     */
    BOARDS: [
      { id: 'octogono', points: 1,
        echo: [0, 0, 0.2, 0.4, 0.7, 0.8], big: [2, 2, 2, 2, 1, 0.9], fill: [0.44, 0.32, 0.3, 0.25, 0.25, 0.25], refill: [0.36, 0.24, 0.2, 0.15, 0.15, 0.15],
        rows: ['...####...', '.########.', '.########.', '##########', '##########', '##########', '##########', '.########.', '.########.', '...####...'] },
      { id: 'quadrado', points: 1.1, mutant: true,
        echo: [0.9, 0.9, 0.9, 0.95, 0.95, 0.95], big: [2.5, 2.2, 1.5, 1, 0.8, 0.6], fill: [0.35, 0.25, 0.25, 0.25, 0.25, 0.25], refill: [0.25, 0.15, 0.15, 0.15, 0.15, 0.15],
        rows: ['########', '########', '########', '########', '########', '########', '########', '########'] },
      { id: 'ampulheta', points: 1.15,
        echo: [0, 0, 0.2, 0.6, 0.75, 0.82], big: [0.3, 0.5, 0.7, 0.8, 0.8, 0.7], fill: [0.45, 0.4, 0.25, 0.25, 0.25, 0.25], refill: [0.2, 0.15, 0.15, 0.15, 0.15, 0.15],
        rows: ['#########', '#########', '#########', '.#######.', '..#####..', '.#######.', '#########', '#########', '#########'] },
      { id: 'trevo', points: 1.25,
        echo: [0.1, 0.3, 0.7, 0.85, 0.9, 0.9], big: [1, 1.5, 1, 0.9, 0.7, 0.3], fill: [0.4, 0.25, 0.25, 0.25, 0.25, 0.25], refill: [0.15, 0.15, 0.15, 0.15, 0.15, 0.15],
        rows: ['.###.###.', '####.####', '#########', '#########', '..##.##..', '#########', '#########', '####.####', '.###.###.'] },
    ],
    /**
     * Tabuleiros com `mutant`: fases internas. Uma fase acaba com `lines` linhas feitas e sem obstáculos; o tabuleiro muda e entra a
     * formação seguinte de `stages` ('1' = obstáculo com fissuras, sai com um golpe; '2' = inteiro, precisa de dois). Acabada a lista,
     * recomeça só com inteiros. Cada linha dá um golpe nos obstáculos que lhe tocam; com SWEEP_LINE, em todos.
     * Desafio, à vez: `taskLines` linhas da cor pedida, ou uma das `forms` com octógonos da mesma cor. Dá uma peça explosiva,
     * guardada fora das 3 peças; no máximo `keep` de cada vez.
     * `points`: por golpe e por octógono rebentado.
     */
    MUTATION: {
      lines: 3, taskLines: 2, points: 10, keep: 1,
      forms: [['.#.', '###', '.#.'], ['#..', '#..', '###'], ['###', '.#.', '.#.'], ['#.#', '.#.', '#.#'], ['#.#', '###'], ['.##', '##.', '#..']],
      stages: [
        ['1......1', '........', '........', '........', '........', '........', '........', '1......1'],
        ['........', '........', '........', '...11...', '...11...', '........', '........', '........'],
        ['11....11', '1......1', '........', '........', '........', '........', '1......1', '11....11'],
        ['........', '........', '...11...', '..1..1..', '..1..1..', '...11...', '........', '........'],
        ['2......2', '........', '........', '...11...', '...11...', '........', '........', '2......2'],
        ['........', '........', '...11...', '..1221..', '..1221..', '...11...', '........', '........'],
        ['21....12', '1......1', '........', '........', '........', '........', '1......1', '21....12'],
        ['........', '........', '...22...', '..2..2..', '..2..2..', '...22...', '........', '........'],
      ],
    },
    LESSON_MS: 5500,       // quanto tempo fica à vista a explicação de cada exemplo da aula; um toque avança
    LINE_MIN: 5,           // octógonos seguidos da mesma cor que formam uma linha (ver tests/simulacao.js)
    TRAY: 3,               // peças disponíveis em simultâneo
    MAX_BLOCKS: 2,         // uma ajuda por partida: da 1.ª vez sem jogadas um anúncio (ou nada, sem Internet) liberta uma linha; à 2.ª o jogo acaba
    // Pontos
    POINTS_CELL: 10,       // por octógono numa linha horizontal ou vertical
    DIAGONAL_FACTOR: 1.2,  // a diagonal vale um pouco mais (+20%)
    TOUCH_LINE: 6,         // com esta linha saem também os octógonos da mesma cor que lhe tocam
    SWEEP_LINE: 7,         // com esta (ou maior) saem todos os da mesma cor no tabuleiro
    // Níveis: a dificuldade vem do número de cores e das peças que saem, que cada tabuleiro afina com `echo` e `big` (ver BOARDS).
    // `goal` = pontos feitos dentro do nível para aparecer a proposta de subida.
    // `points`: multiplica os pontos das linhas, para que um bom jogador ganhe sempre um pouco mais por jogada num nível mais difícil
    // (menos no modo herói, que tem metas próprias). Mexeu na dificuldade? Medir com: node tests/simulacao.js jogos 40 [tabuleiro].
    LEVELS: [
      { colors: 3, goal: 1000, points: 1 },
      { colors: 4, goal: 1700, points: 1.4 },
      { colors: 5, goal: 2400, points: 1.7 },
      { colors: 6, goal: 3200, points: 2 },
      { colors: 7, goal: 4100, points: 2.3 },
      { colors: 8, goal: Infinity, points: 2.7 },
    ],
    STREAK_KEEP: 3,        // a série de linhas só se perde ao fim destas jogadas seguidas sem nenhuma
    /**
     * Desafio do Octávio (daily.js): por dia, o mesmo tabuleiro e as mesmas peças para todos, com `moves` jogadas. `days`: um por dia, à vez.
     * `level`: nível de cores (0 = 3 cores); `stars`: pontos para 1, 2 e 3 estrelas. Mexeu? Medir com: node tests/simulacao_objetivos.js desafio 60.
     */
    CHALLENGE: { from: '2026-12-28', moves: 30, days: [
      { board: 'octogono', level: 1, stars: [1000, 1800, 2500] }, { board: 'ampulheta', level: 1, stars: [500, 1400, 2200] },
      { board: 'quadrado', level: 1, stars: [1000, 1900, 2600] }, { board: 'trevo', level: 1, stars: [500, 1400, 2300] },
      { board: 'octogono', level: 2, stars: [700, 1700, 2500] }, { board: 'quadrado', level: 2, stars: [500, 1300, 2300] },
      { board: 'ampulheta', level: 2, stars: [600, 1400, 2200] }] },
    // Letreiro (ms)
    LED_RECORD_MS: 6000,
    ADS_PER_CAMPAIGN: 2,   // apresentações no banner antes de mudar de marca
    PLACEMENT_MS: 6500,    // duração do product placement junto aos pontos; abaixo de ~500 ms seria publicidade subliminar, que é proibida
    PLACEMENT_GAP_MS: 12000,
    // Com avisos por ler, o Octávio aponta para o sino de tempos a tempos (ms, mais até metade ao acaso)
    POINT_MS: 24000,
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
      provider: 'casa', testing: true, houseMs: 5000, // fica assim no lançamento: mais tempo cansa sem render
      rewarded: { android: 'ca-app-pub-3940256099942544/5224354917', ios: 'ca-app-pub-3940256099942544/1712485313' },
      banner: { android: 'ca-app-pub-3940256099942544/6300978111', ios: 'ca-app-pub-3940256099942544/2934735716' },
      bannerMs: 60000, // uma apresentação por minuto à vista; também é o mínimo da AdMob entre pedidos
    },
    /**
     * Medidas do banner permanente, em dp: todas da AdMob. `column`: por cima do letreiro, a maior que couber na largura;
     * `side`: com o ecrã na horizontal, um de cada lado do jogo, só da casa ou de contratos, nunca da AdMob; onde a largura não chega,
     * encolhe até à moldura ter `sideMin`. `gap`: distância ao que está ao lado, para não haver toques por engano.
     */
    BANNER: {
      column: [{ size: 'LEADERBOARD', w: 728, h: 90 }, { size: 'FULL_BANNER', w: 468, h: 60 }, { size: 'BANNER', w: 320, h: 50 }],
      side: { w: 300, h: 250 }, sideMin: 160, gap: 14, sideGap: 28, minHeight: 520,
    },
    /**
     * Música de fundo. `classic`: entra na opção "Clássicas, à vez". Só gravações em domínio público ou CC0, com a
     * origem escrita em assets/musica/LICENCAS.md. Nomes em i18n.js (m_id).
     */
    MUSIC: [
      ...['noturno', 'valsa', 'preludio', 'aria', 'manha', 'sinfonia', 'fantasia', 'figaro', 'gota', 'anitra', 'minuto', 'andante', 'montanha', 'postumo', 'cotovia', 'allegretto'].map(id => ({ id, classic: true, file: `assets/musica/${id}.mp3` })),
      { id: 'octalinha', file: 'assets/marca/octalinha-musica.mp3' },
    ],
    MUSIC_LEVEL: 0.35,
    /** Música do modo herói, original e sintetizada em audio.js: volume e batidas por minuto no começo e no fim do tempo. */
    TENSE: { level: 0.5, bpm: [104, 156] },
    /** Prémios: um dia conta com `minMs` de jogo ativo, com ou sem Internet. Um atestado por cada `certDays` dias jogados; cada um justifica um dia de falta. */
    DAILY: { minMs: 10 * 60000, certDays: 12, certMax: 2 },
    /**
     * Rondas dos prémios, iguais às do ranking: `dias` seguidos, contados a partir de `from` (uma segunda-feira, a mesma de
     * supabase/ranking.sql). Quem está no ranking usa a duração que o servidor diz; os outros usam esta.
     * Um dia na fase de testes (TESTS); uma semana depois de `ranking.lancar()`.
     */
    ROUND: { from: '2026-12-28', dias: TESTS ? 1 : 7 },
    /**
     * Roupas do Octávio. Com `streak` (as especiais): ganhas com esses dias seguidos, em que o atestado conta. As de época: jogar
     * mesmo todos os dias de uma ronda (ROUND) que acabe na época; um dia com atestado perde a roupa dessa ronda. Época:
     * Pelo menos uma por cada dia do ano (verificado em tests/rewards.test.js). `from`/`to` = [mês, dia], ou `easter` = dias em relação à Páscoa. Desenho em outfits.js.
     * Com `rescues`: ganha com esse total de salvamentos no modo herói.
     */
    OUTFITS: [ // roupa nova: acrescentar também em ranking.roupas(), em supabase/ranking.sql, para se ver no ranking
      { id: 'natal', from: [12, 1], to: [12, 26] },
      { id: 'anonovo', from: [12, 27], to: [1, 6] },
      { id: 'inverno', from: [1, 7], to: [1, 31] },
      { id: 'namorados', from: [2, 1], to: [2, 14] },
      { id: 'carnaval', easter: [-54, -46] },
      { id: 'aviador', from: [2, 15], to: [3, 19] },
      { id: 'primavera', from: [3, 20], to: [4, 30] },
      { id: 'pascoa', easter: [-14, 1] },
      { id: 'abelha', from: [5, 1], to: [5, 31] },
      { id: 'arraial', from: [6, 1], to: [6, 30] },
      { id: 'praia', from: [7, 1], to: [8, 31] },
      { id: 'gelado', from: [8, 1], to: [8, 31] },
      { id: 'escola', from: [9, 1], to: [9, 21] },
      { id: 'outono', from: [9, 22], to: [10, 20] },
      { id: 'halloween', from: [10, 15], to: [10, 31] },
      { id: 'magusto', from: [11, 1], to: [11, 15] },
      { id: 'chuva', from: [11, 16], to: [11, 30] },
      { id: 'marinheiro', streak: 7 },
      { id: 'pirata', streak: 14 },
      { id: 'coroa', streak: 30 },
      { id: 'heroi', rescues: 10 },
    ],
    /**
     * Clube do Octávio: assinatura mensal do Google Play (`product`), a única coisa à venda (utilizador, 2026-12-31), com roupas próprias, símbolo no ranking e sem anúncios enquanto dura.
     * Regras em club.js, janela em shop.js, confirmação da assinatura em supabase/functions/.
     * Na app: "Apoia o criador do jogo"; quem assina é Super Apoiante. Os preços e os países definem-se na Play Console. Todo o jogo é grátis.
     * `on`: com false não há venda. Desligado na fase de testes (TESTS), a não ser com SALE; para o público, só com a compra a funcionar.
     * `trial`: fase de testes sem venda: todos são Super Apoiantes, com tudo aberto, só para experimentar. `testFrom` e `testDays`: quem completar esses dias seguidos, contados desde essa data, fica
     * Super Apoiante sem pagar depois do lançamento; quem decide é o servidor (`inicio_teste` e `dias_teste` em supabase/ranking.sql).
     * `keepDays`: dias que a assinatura vale sem resposta do Google Play. `askMs`: com o jogo aberto, de quanto em quanto tempo se confirma que ainda dura. `outfits`: roupas só de assinantes, uma por cada mês de apoio, por esta ordem;
     * vestem-se enquanto dura a assinatura. `tiers`: medalha que cada uma traz, a partir desse mês. `countries`: roupas de países (countries.js) que o jogador escolhe em cada mês de apoio, e que ficam.
     * `monthMs`: na fase de testes um mês dura 5 minutos, como nas compras de teste do Google Play; depois, conta-se pelo calendário. Cada roupa aparece `outfitMs` na janela do apoio.
     */
    CLUB: { on: !TESTS || SALE, trial: TESTS && !SALE, testFrom: '2027-01-04', testDays: 14, product: 'clube', keepDays: 7, askMs: 60000,
      outfits: ['mergulhador', 'magico', 'astronauta', 'cozinheiro', 'detetive', 'cavaleiro', 'vaqueiro', 'viking', 'robo', 'farao', 'dragao', 'galaxia'], outfitMs: 3000,
      tiers: { 1: 'bronze', 2: 'prata', 3: 'ouro', 6: 'diamante', 12: 'lenda' }, countries: 10, monthMs: TESTS ? 5 * 60000 : 0,
      server: '', manage: 'https://play.google.com/store/account/subscriptions?sku=clube&package=com.octalinha.jogo' },
    /**
     * Octávio personalizado, só de quem apoia (persona.js). A posição na lista é o que se guarda: só se acrescenta no fim, até 16 por lista, e nunca se muda a ordem.
     * O primeiro de cada lista é o original. Nomes em i18n.js (c_, mouth_ e hair_).
     */
    PERSONA: {
      COLORS: [{ id: 'original' }, { id: 'vermelho', hex: '#e5323f' }, { id: 'laranja', hex: '#ff8a1f' }, { id: 'amarelo', hex: '#ffcf33' }, { id: 'verde', hex: '#35b84b' }, { id: 'turquesa', hex: '#1fc4b8' },
        { id: 'azul', hex: '#2f7dff' }, { id: 'roxo', hex: '#8a4be0' }, { id: 'rosa', hex: '#ff6fb5' }, { id: 'castanho', hex: '#8a5228' }, { id: 'branco', hex: '#f4f4f0' }, { id: 'cinzento', hex: '#8a97a3' }, { id: 'preto', hex: '#2b2a33' }],
      MOUTHS: ['sorriso', 'gargalhada', 'lingua', 'labios', 'dentes'],
      HAIRS: ['nenhum', 'curto', 'comprido', 'caracois', 'crista', 'totos'],
    },
    /**
     * Modo herói (hero.js): salvamentos em série contra o tempo. Não conta para o ranking, os campeonatos nem o recorde.
     * `seconds` e `goals`: tempo e meta por nível de cores; a meta sobe `growth` a cada salvamento, e a cada `colorEvery` entra mais uma cor.
     * `bonus`: segundos ganhos por linha; `stuckCost`: segundos perdidos ao trocar as peças quando nenhuma cabe; `extra`: segundos do vídeo opcional,
     * uma vez por salvamento; `hurry`: segundos finais, com o tempo a vermelho. `intro`: duração do perigo e do susto (ms); `show`: a do desfecho (ms).
     * `count`: contagem, em segundos, antes de o tempo começar. Aberto a todos, nos 4 tabuleiros, com ou sem Internet.
     * Medir com: node tests/simulacao.js heroi 40 [tabuleiro].
     */
    HERO: { dangers: ['moreia', 'rede', 'pedra', 'tubarao'], seconds: [90, 90, 90, 100, 110, 120], goals: [350, 260, 220, 230, 230, 200], growth: 1.1, colorEvery: 3,
      bonus: { diagonal: 3, touch: 5, sweep: 8 }, stuckCost: 10, extra: 20, hurry: 15, intro: [1500, 1200], count: 3, show: 2600 },
    /** Ranking com alcunha, só para quem entra (ver supabase/ranking.sql). A chave é pública: só chama as funções do ranking. */
    RANKING: { url: '', key: '' }, // cliente Web da Google Cloud, público: o mesmo do Supabase
    /**
     * Com ranking: pontos enviados de `syncMs` em `syncMs` de jogo. Para todos, a jogar, pergunta-se ao servidor se há Internet:
     * de `checkMs` em `checkMs` com pontos por confirmar, de `idleMs` em `idleMs` sem eles e de `retryMs` em `retryMs` sem ligação.
     * `timeoutMs`: tempo máximo à espera da resposta.
     */
    ONLINE: { syncMs: 60000, checkMs: 10000, idleMs: 30000, retryMs: 15000, timeoutMs: 5000, rankMs: 4000 },
    /** Campeonatos entre amigos: duração em semanas (acabam ao domingo). Convites novos: procurados ao abrir o menu, no máximo uma vez por `pollMs`, e a jogar de `playPollMs` em `playPollMs`. */
    FRIENDS: { weeks: [1, 2, 4], pollMs: 60000, playPollMs: 5 * 60000 },
    /** Novidades mostradas a todos no sino, da mais recente para a mais antiga. Textos em i18n.js, com o mesmo nome. */
    NEWS: ['news_1250', 'news_1240', 'news_1230', 'news_1210', 'news_1200', 'news_1190', 'news_1185', 'news_1184', 'news_1180', 'news_1170', 'news_1150', 'news_1140', 'news_180', 'news_170', 'news_160', 'news_150'],
    /** Páginas publicadas: na app, a privacidade abre aqui, no browser, e o jogo fica como está. */
    SITE: 'https://figueiredods.github.io/octalinha/',
    /** Métricas anónimas (ver supabase/metricas.sql). A chave é pública: só permite inserir. Vazio = não envia. */
    METRICS: { url: '', key: '' },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = config;
  else g.OL = Object.assign(g.OL || {}, { config });
})(typeof window !== 'undefined' ? window : globalThis);
