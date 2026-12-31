/**
 * i18n.js — idioma do jogo: português ('pt') ou inglês americano ('en').
 * Os textos fixos em português estão no index.html, nos elementos com data-t (ou data-t-label para aria-label);
 * aqui fica a tradução desses textos e, nas duas línguas, os que o jogo escreve.
 */
(function (g) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const OCTEN = 10; // nível mais alto do ranking, com nome próprio
  const LOCALE = { pt: 'pt-PT', en: 'en-US' };
  const TEXT = {
    pt: {
      helloGo: 'Continuar',
      loginOff: 'O login com Google ainda não está disponível. Tenta mais tarde.',
      loginFile: 'O jogo está aberto como ficheiro, e a Google só consegue voltar a um endereço da Internet ou do computador. Para entrares com a conta, fecha esta página e abre o jogo com dois cliques em ferramentas/jogar_no_mac.command.',
      loginCancelled: 'Não entraste com a conta Google. Podes tentar outra vez.',
      loginAgain: 'O login expirou. Entra outra vez com a conta Google.',
      loginWait: 'Continua na página da Google…',
      loginDone: p => 'Conta Google ligada. Bem-vindo de volta!' + (p ? ` O teu recorde: ${p}.` : ''), loginNoKeep: 'Conta Google ligada, mas o teu progresso ainda não chegou. Confirma a Internet e volta a abrir o ranking daqui a pouco.',
      nickGone: 'Estiveste mais de 4 semanas sem jogar e a tua alcunha ficou livre. Escolhe a mesma, se ainda estiver disponível, ou outra. Os amigos e os símbolos continuam na tua conta.',
      linkNote: 'Liga a tua conta Google para não perderes a alcunha, o nível e os símbolos se desinstalares o jogo.',
      inMoment: 'menos de 1 minuto',
      see: 'Ver',
      cupOwn: 'Já criaste um campeonato que está a decorrer. Podes criar outro quando acabar, ou se saíres dele.',
      cupGuest: 'Já estás num campeonato como convidado. Só podes aceitar outro quando esse acabar, ou se saíres dele.',
      cupNameBad: 'O nome deve ter 3 a 24 letras ou números, com 4 números no máximo, e sem palavras ofensivas.',
      lessonDrag: 'Arrasta a peça e junta 5 da mesma cor', lessonTurn: 'Toca na peça para a rodar', lessonDrop: 'Agora arrasta-a para a linha', lessonDone: 'Já sabes jogar!', recordIs: p => `Recorde ${p}`,
      news_1170: 'Novidades: a peça nova cabe sempre, enquanto houver uma casa livre, e o jogo só acaba com o tabuleiro cheio, com uma ajuda por partida. Há um recorde por tabuleiro e por nível, os níveis mais difíceis valem mais pontos, o jogo abre logo na tua partida e o tabuleiro ficou sem publicidade.',
      news_1150: 'Novidades: nesta versão de teste, os 4 tabuleiros, as músicas e o modo herói estão todos abertos, e o ranking fecha todos os dias.',
      news_1140: 'Novidades: o modo herói, em que salvas o Octávio antes que o tempo acabe, e um ícone novo.',
      news_180: 'Novidades: o octógono passa a tabuleiro principal e está mais exigente, e o quadrado agora muda por fases, com obstáculos cinzentos e peças explosivas para guardar e usar quando quiseres.',
      sNews: v => `Novidades da versão ${v}`, sFree: 'A tua alcunha ficou livre', sFriend: n => `Convite de amizade de ${n}`, sCup: n => `Convite de ${n} para um campeonato`, sAccepted: 'Convite de amizade aceite', sCupOver: 'Campeonato terminado',
      sHidden: 'A tua alcunha foi denunciada', sRound: 'Resultado da ronda', sLink: 'Liga a tua conta Google', sServer: 'Mensagem da Octalinha', msgNew: 'por ler', msgRead: 'lida',
      phase: n => `Fase ${n}`, taskLines: (a, b) => `Linhas ${a}/${b}`, taskForm: 'Forma', mutation: n => `Mutação! Fase ${n}`, bombWon: 'Explosiva guardada!', bombFull: 'Já tens uma guardada', bombDrag: 'Arrasta-a para o tabuleiro', formDone: 'Forma certa!',
      news_170: 'Novidades: um perfil com o teu resumo, mais dez músicas e 17 roupas de época, todo o ano, para quem jogar todos os dias de uma ronda.',
      lapRule: n => (n === 1 ? 'Para ganhar uma roupa de época, completa um dia de jogo dentro das datas dela. Durante os testes, cada ronda dura só 1 dia. Depois do lançamento, vai durar 7 dias, e será preciso jogar em todos.' : `Para ganhar uma roupa de época, joga todos os dias de uma ronda (${n} dias) dentro das datas dela.`),
      prizeRound: (name, n) => (n === 1 ? `Completaste a ronda de hoje e o Octávio ganhou a roupa "${name}". Durante os testes, cada ronda dura só 1 dia. Depois do lançamento, vai durar 7 dias, e será preciso jogar em todos.` : `Jogaste todos os dias desta ronda e o Octávio ganhou a roupa "${name}".`),
      lapOn: (n, all, d) => `Roupa desta ronda: já jogaste ${n} de ${all} ${all === 1 ? 'dia' : 'dias'}. Acaba a ${d}. O atestado não conta.`, lapLost: d => `Faltou um dia nesta ronda, por isso já não dá roupa. A próxima começa a ${d}.`, lapNone: 'Agora não há roupa de época por ganhar.',
      profileGuest: 'Jogador sem alcunha', proLevel: 'Nível', proRound: 'Esta ronda', proLast: 'Ronda anterior', proStreak: 'Dias seguidos', proBest: 'Melhor sequência', proRecord: 'Recorde',
      placeOf: (p, n, pts) => `${p}.º${n ? ` de ${n}` : ''}, ${pts} pontos`, lastPlace: (p, n) => `${p}.º no nível ${n}`, ofMax: (n, all) => `${n} de ${all}`,
      news_160: 'Novidades: quando o tabuleiro fica quase vazio entram octógonos novos, os tabuleiros mais difíceis dão mais pontos e as notificações também se abrem no menu.',
      restock: 'Mais octógonos!', boardHard: (n, of) => `Dificuldade ${n} de ${of}` + (n > 1 ? ': as linhas são mais difíceis de formar e por isso valem mais pontos' : ''), newsNew: n => (n === 1 ? '1 nova' : `${n} novas`), newsZero: 'Nenhuma',
      news_150: 'Novidades: ranking com 10 níveis, campeonatos entre amigos, quatro tabuleiros, roupas para o Octávio e música clássica.',
      inDays: d => `${d} dias`, inHours: (h, m) => (h ? `${h} h ${m} min` : `${m} min`), hudCloses: x => `Fecho: ${x}`, newsCount: n => (n === 1 ? '1 notificação nova' : `${n} notificações novas`), nowFriend: n => `${n} aceitou o teu convite. Já são amigos!`,
      roundResult: (p, a, n) => `A ronda fechou. Ficaste em ${p}.º lugar no nível ${a} e ${n > a ? `subiste para o ${n === OCTEN ? 'OcTEN' : `nível ${n}`}!` : n < a ? `desceste para o nível ${n}.` : 'continuas no mesmo nível.'}`,
      heroSaved: 'Octávio salvo!', heroNext: 'Próximo salvamento', heroSavedText: (n, next) => `${n === 1 ? 'Primeiro salvamento desta série.' : `${n} salvamentos seguidos.`} A seguir: ${next}.`,
      heroFled: 'O Octávio fugiu por pouco!', heroFledText: (left, n) => `Largou tinta e escapou sem um arranhão. ${left === 1 ? 'Faltava 1 ponto' : `Faltavam ${left} pontos`}. ${n === 1 ? 'Fizeste 1 salvamento' : `Fizeste ${n} salvamentos`} nesta série.`,
      heroBest: n => `Recorde: ${n} ${n === 1 ? 'salvamento' : 'salvamentos'}`, heroNewBest: n => `Novo recorde: ${n}!`, heroAgain: 'Tentar outra vez', 
      heroMore: n => `Ver anúncio e ter mais ${n} segundos`, 
      heroInvite: 'Salva o Octávio antes que o tempo acabe', heroResume: 'Continuar o salvamento', heroGoal: n => `Faz ${n} pontos!`, heroHud: n => `Meta: ${n}`,
      heroSwap: n => `Peças novas: −${n} s`, heroBonus: n => `+${n} s`, heroWord: 'Salvo!', heroAlert: (name, n, s) => `O Octávio está em perigo: ${name}. Faz ${n} pontos em ${s} segundos.`,
      d_moreia: 'Moreia', d_rede: 'Rede de pesca', d_pedra: 'Pedra', d_tubarao: 'Tubarão', dTimes: n => (n === 0 ? 'Por vencer' : n === 1 ? 'Vencido 1 vez' : `Vencido ${n} vezes`),
      heroTotal: (n, need) => (n >= need ? `Já salvaste o Octávio ${n} vezes.` : `Salvaste o Octávio ${n} de ${need} vezes. Com ${need}, ele ganha a roupa de herói.`),
      o_heroi: 'Herói', needRescues: n => `${n} salvamentos`, prizeRescues: (name, n) => `Com ${n} salvamentos, o Octávio ganhou a roupa "${name}".`,
      daily: 'Desafio do Octávio', journey: 'Viagem', dailyLeave: 'Sair do desafio', journeyLeave: 'Sair da viagem', dailyResume: 'Continuar o desafio', journeyResume: 'Continuar a viagem', movesLeft: n => (n === 1 ? '1 jogada' : `${n} jogadas`),
      dailyRule: n => `Todos os dias um desafio novo: o mesmo tabuleiro e as mesmas peças para todos. Tens ${n} jogadas para fazer o máximo de pontos.`, dailyPlay: 'Jogar o desafio de hoje', dailyRepeat: 'Jogar outra vez', dailyNew: 'Novo hoje',
      dailySum: (n, s) => `Este mês: ${n === 1 ? '1 desafio' : `${n} desafios`} e ${s === 1 ? '1 estrela' : `${s} estrelas`}.`, dayResult: (p, s) => `${p} pontos, ${s === 1 ? '1 estrela' : `${s} estrelas`}`, nColors: n => `${n} cores`, nStars: n => (n === 1 ? '1 estrela' : `${n} estrelas`), starAt: (n, p) => `${'★'.repeat(n)} aos ${p}`,
      dailyDone: 'Desafio feito!', dailyEnd: 'Fim do desafio', dailyPoints: p => `Fizeste ${p} pontos.`, dailyBest: 'É o teu melhor resultado deste dia!', dailyKept: p => `O teu melhor continua a ser ${p}.`, dailyMore: n => `Faltaram ${n} para a estrela seguinte.`, dailyCal: 'Ver o calendário',
      journeyLevel: n => `Viagem: nível ${n}`, playLevel: n => `Jogar o nível ${n}`, inMoves: n => `${n} jogadas`, journeySum: (n, all, s) => `${n} de ${all} níveis feitos, ${s === 1 ? '1 estrela' : `${s} estrelas`}.`, journeyAt: (n, all) => `Nível ${n} de ${all}`, journeyAll: 'Completa!',
      journeyWon: 'Nível feito!', journeyWonText: (n, left) => (left ? `Passaste o nível ${n} e ainda te sobraram ${left === 1 ? '1 jogada' : `${left} jogadas`}.` : `Passaste o nível ${n} mesmo na última jogada!`), journeyEnd: 'Chegaste ao fim da Viagem!', journeyEndText: 'O Octávio agradece a companhia nos 50 níveis. Podes repetir qualquer um para ganhar mais estrelas.',
      journeyLost: 'Foi por pouco!', journeyLostText: w => `Acabaram as jogadas. Faltou: ${w}.`, journeyFull: w => `O tabuleiro encheu. Faltou: ${w}.`, journeyNext: 'Nível seguinte', journeyMap: 'Ver o mapa',
      g_linhas: n => `${n === 1 ? '1 linha' : `${n} linhas`}`, g_diagonais: n => (n === 1 ? '1 diagonal' : `${n} diagonais`), g_longas: n => `${n}× linha de 6`, g_cor: n => `×${n}`, g_pedras: n => `×${n}`, g_forma: n => `×${n}`, goalOk: '✓',
      w_linhas: n => (n === 1 ? 'fazer 1 linha' : `fazer ${n} linhas`), w_diagonais: n => (n === 1 ? 'fazer 1 linha na diagonal' : `fazer ${n} linhas na diagonal`), w_longas: n => (n === 1 ? 'fazer 1 linha de 6 ou mais' : `fazer ${n} linhas de 6 ou mais`), w_cor: (n, c) => `tirar ${n} ${n === 1 ? 'octógono' : 'octógonos'} ${c}`,
      w_pedras: n => (n === 1 ? 'partir 1 pedra, com uma linha que lhe toque' : `partir ${n} pedras, com linhas que lhes toquem`), w_forma: n => (n === 1 ? 'fazer 1 vez a forma pedida, de uma só cor' : `fazer ${n} vezes a forma pedida, de uma só cor`),
      c_1: 'de cor vermelha', c_2: 'de cor amarela', c_3: 'de cor azul', c_4: 'de cor verde', c_5: 'de cor roxa', c_6: 'de cor laranja', c_7: 'de cor turquesa', c_8: 'de cor rosa',
      share: 'Partilhar', shareRecord: 'Partilhar o recorde', shareSaved: 'Imagem descarregada', shareFail: 'Não foi possível partilhar', shareDare: 'Consegues fazer melhor?', recordOf: 'Novo recorde', shareDaily: (p, d) => `Fiz ${p} pontos no Desafio do Octávio de ${d}, na Octalinha. Consegues fazer melhor?`, shareBest: p => `Novo recorde na Octalinha: ${p} pontos. Consegues fazer melhor?`,
      sKeep: 'Guarda o teu progresso', keepDone: 'Progresso guardado na conta.', keepOff: 'Desligado. A cópia que estava na conta foi apagada.',
      news_1184: 'Novidades: as roupas do Octávio passam a ganhar-se a jogar, também nesta versão de teste. A da época vem com 10 minutos de jogo num dia dentro das datas dela, em Menu > Prémios. O teu maior recorde aparece logo no menu e no perfil, também depois de reinstalares e entrares com a mesma conta Google, se o progresso estiver guardado na conta.',
      news_1180: 'Novidades: o Desafio do Octávio, igual para todos e novo todos os dias, a Viagem, com 50 níveis e objetivos, e imagens para partilhares os teus resultados. Joga-se tudo sem Internet, a série só se perde ao fim de 3 jogadas sem linha, há aspeto escuro e podes guardar o teu progresso na conta, em Menu > Ranking.',
      stuckFree: 'O Octávio liberta uma linha à tua escolha, sem anúncio. Os teus pontos continuam.', heroMoreFree: n => `Mais ${n} segundos, sem anúncio`, offlineHud: 'Offline: sem ranking', offlineHudClub: 'Offline: conta depois',
      ledClub: 'JOGA SEM ANÚNCIOS|ROUPAS SÓ PARA O CLUBE|APOIA O CRIADOR DO JOGO', adClub: 'Clube do Octávio: roupas exclusivas, símbolo no ranking e sem anúncios',
      clubDone: 'Compra feita. Obrigado!', clubPending: 'O pagamento está por confirmar. Fica tudo ativo assim que o Google Play o aceitar.', clubFail: 'A compra não foi concluída. Se o Google Play te cobrou, toca em "Já comprei: recuperar".', clubNotOwned: 'Não há nenhuma compra ativa na conta Google Play deste aparelho.', onceBuy: 'Tirar os anúncios', oncePrice: p => `Tirar os anúncios: ${p}`,
      ad: 'Publicidade', points: 'Pontos', record: 'RECORDE', newRecord: 'RECORDE!',
      ledTips: 'A PEÇA NOVA CABE SEMPRE|DESAFIO NOVO TODOS OS DIAS|NA DIAGONAL VALE MAIS|4 TABULEIROS, 17 MÚSICAS|7 SEGUIDOS LIMPAM A COR|MODO HERÓI: SALVA O OCTÁVIO',
      level: n => `Nível ${n}`, levelNote: (n, c) => `Nível ${n}: ${c} cores` + (n > 1 ? '. As linhas valem mais pontos' : ''), levelLabel: (n, c) => `Nível ${n}, ${c} cores`,
      live: p => `${p} pontos`, resume: 'Continuar', resumeWith: p => `Continuar com ${p} pontos`, play: 'Jogar', newGame: 'Começar novo jogo',
      tide: 'Maré cheia!', wave: 'Onda!', triple: 'Tripla!', double: 'Dupla!', diagonal: 'Diagonal!', streak: n => `Série ×${n}`, freed: 'Linha livre!', levelUp: n => `Nível ${n}!`,
      overTitle: 'Fim do jogo', stuckTitle: 'O tabuleiro está cheio',
      overText: p => `O tabuleiro encheu outra vez. Fizeste ${p} pontos. O Octávio já tem outro tabuleiro pronto para ti!`,
      stuckAd: 'O Octávio pode libertar uma linha à tua escolha, se vires um anúncio até ao fim. Os teus pontos continuam.',
      
      
      
      clubOnly: 'Clube', freeNow: 'Libertar uma linha', 
      
      
      
      anual: 'Anual', mensal: 'Mensal', anualPrice: p => `Anual: ${p}`, mensalPrice: p => `Mensal: ${p}`, anualNote: 'Cobrado uma vez por ano, com renovação automática', mensalNote: 'Cobrado todos os meses, com renovação automática',
      trialThen: (n, d, p) => `${n} dias grátis. A ${d} são cobrados ${p}, com renovação automática`,
      clubSoon: 'O apoio ainda não está disponível no teu país.', clubApp: 'O apoio faz-se na app Android, instalada pelo Google Play.', clubNone: 'O Google Play não está a responder. Verifica a ligação e tenta mais tarde.', 
      
      o_astronauta: 'Astronauta', o_mergulhador: 'Mergulhador', o_magico: 'Mágico',
      adLoading: 'A carregar o anúncio…', adLeft: s => `Faltam ${s} s`,
      offerText: (p, n, c) => `Fizeste ${p} pontos no nível ${n}. O nível ${n + 1} junta mais uma cor (passam a ser ${c}) e as linhas valem mais pontos. O tabuleiro e os pontos continuam.`,
      goUp: n => `Subir para o nível ${n}`, stay: n => `Ficar no nível ${n}`,
      board_quadrado: 'Quadrado mutante: fases com obstáculos', board_octogono: 'Octógono, o principal e o maior', board_trevo: 'Trevo, com um buraco no meio', board_ampulheta: 'Ampulheta, estreita no meio',
      dayDone: 'Dia completo!', days: n => (n === 1 ? '1 dia seguido' : `${n} dias seguidos`), noStreak: 'Começa hoje a tua sequência',
      todayLeft: (m, n) => `Hoje: ${m} de ${n} minutos`, todayDone: 'O dia de hoje já conta!',
      certText: (n, max, d, need) => `Tens ${n} de ${max}. ${n >= max ? 'Não cabem mais.' : `O próximo chega com ${need} dias de jogo: já tens ${d}.`} Cada um justifica um dia sem jogar, para não perderes a sequência.`,
      newCert: 'Ganhaste também um atestado médico!',
      sickText: (n, s, have) => `Faltaste ${n === 1 ? '1 dia' : `${n} dias`} e tens uma sequência de ${s}. Podes justificar com ${n === 1 ? '1 atestado' : `${n} atestados`} (tens ${have}).`,
      o_natal: 'Pai Natal', o_anonovo: 'Ano Novo', o_carnaval: 'Carnaval', o_pascoa: 'Páscoa', o_inverno: 'Inverno', o_namorados: 'Dia dos Namorados', o_aviador: 'Aviador de março', o_primavera: 'Primavera', o_abelha: 'Abelha de maio', o_arraial: 'Santos Populares', o_gelado: 'Gelado de verão', o_escola: 'Regresso às aulas', o_outono: 'Outono', o_magusto: 'Magusto', o_chuva: 'Dias de chuva', o_praia: 'Praia', o_halloween: 'Halloween', o_marinheiro: 'Marinheiro', o_pirata: 'Pirata', o_coroa: 'Rei dos mares',
      needDays: n => `${n} dias seguidos`, needSeason: (a, b) => `De ${a} a ${b}`, wearing: 'Vestida', tapToWear: 'Toca para vestir', wearHint: 'Toca numa roupa ganha para vestir ou tirar.',
      prizeText: (name, n) => `Com ${n} dias seguidos, o Octávio ganhou a roupa "${name}".`,
      rankOff: 'Entrar', loading: 'A carregar…', rankNet: 'O ranking não está disponível agora. Verifica a ligação e tenta mais tarde.',
      nickInvalid: 'Usa 3 a 16 letras ou números, com 4 números no máximo.', nickBad: 'Essa alcunha não é permitida. Escolhe outra.', nickTaken: 'Essa alcunha já está ocupada. Escolhe outra. Se era a tua, entraste com outra conta Google: toca em "Usar outra conta Google" e escolhe a de antes.', rankFull: 'Hoje já não há lugares. Tenta amanhã.',
      rankLevel: (n, all, l) => `Liga ${l}, ${n === OCTEN ? 'OcTEN, ' : ''}nível ${n} de ${all}`, rankShort: n => (n === OCTEN ? 'OcTEN' : `Nível ${n}`), rankLast: (p, n) => `Na ronda anterior: ${p}.º lugar no nível ${n}.`,
      rankEnds: (x, d) => `Fecho da ronda: ${x}\nContam os pontos feitos até ao fim do dia ${d}.`, rankClosing: (h, x, p) => `Esta ronda acabou. Os níveis mudam às ${h}, daqui a ${x}.\nOs teus pontos de hoje (${p}) já contam para a seguinte.`,
      rankMove: (up, down) => { const w = [up && (up === 1 ? 'sobe o 1.º' : `sobem os ${up} primeiros`), down && (down === 1 ? 'desce o último' : `descem os ${down} últimos`)].filter(Boolean).join(' e '); return w && `Com os jogadores de agora, ${w}.`; },
      b_fundador: 'Fundador: joga desde os testes', b_mensal: 'Super Apoiante mensal', b_anual: 'Super Apoiante anual', 
      
      
      rankAway: 'Estás fora do ranking por não jogares há 4 semanas. Voltas quando fizeres pontos.', rankBanned: 'Foste retirado do ranking por pontos que não são possíveis a jogar. Se achas que é engano, escreve-nos pela página de apoio.',
      nickHidden: 'A tua alcunha foi denunciada e os outros jogadores não a veem. Podes sair e entrar com outra.', someone: 'Jogador', report: n => `Denunciar ${n}`, reported: 'Denúncia enviada.',
      left: 'Saíste do ranking. Os teus dados foram apagados.',
      myNick: n => `A tua alcunha: ${n}. Diz aos teus amigos para te convidarem por ela.`, invite: 'Convidar', invites: n => (n === 1 ? '1 convite' : `${n} convites`), friendCount: n => (n === 1 ? '1 amigo' : `${n} amigos`),
      theirNick: 'Alcunha', inviteNick: 'Alcunha de quem queres convidar', invited: 'Convite enviado.', nowFriends: 'Já são amigos!', refused: 'Convite recusado.', removed: 'Retirado da lista.', sent: 'À espera de resposta',
      friendLevel: (n, l) => `${n === OCTEN ? 'OcTEN' : `Nível ${n}`} da liga ${l}`, friendAway: 'Sem jogar há mais de 4 semanas', askFriend: n => `${n} quer juntar-te aos amigos`, askCup: (n, c, d) => `${n} convida-te para ${c ? `o campeonato "${c}"` : 'um campeonato'}, até ${d}`,
      m_todas: 'Clássicas, à vez', m_fantasia: 'Chopin: Fantasia-Improviso', m_figaro: 'Mozart: As Bodas de Fígaro', m_gota: 'Chopin: Prelúdio "Gota de Água"', m_anitra: 'Grieg: Dança de Anitra', m_minuto: 'Chopin: Valsa do Minuto', m_andante: 'Schubert: Andante da Sonata D. 664', m_montanha: 'Grieg: Na Gruta do Rei da Montanha', m_postumo: 'Chopin: Noturno em dó sustenido menor', m_cotovia: 'Haydn: Quarteto "A Cotovia"', m_allegretto: 'Brahms: Allegretto da Sinfonia n.º 3', m_noturno: 'Chopin: Noturno op. 9 n.º 2', m_valsa: 'Chopin: Valsa op. 64 n.º 2', m_preludio: 'Bach: Prelúdio em dó maior', m_aria: 'Bach: Ária das Variações Goldberg', m_manha: 'Grieg: Manhã (Peer Gynt)', m_sinfonia: 'Mozart: Sinfonia n.º 40', m_octalinha: 'Tema da Octalinha',
      rankHud: p => `Ranking: ${p}`,
      rankCount: n => (n === 1 ? '1 jogador neste nível' : `${n} jogadores neste nível`),
      accept: 'Aceitar', refuse: 'Recusar', tapAgain: 'Confirmar', removeFriend: n => `Deixar de ser amigo de ${n}`, cancelInvite: n => `Cancelar o convite a ${n}`,
      cupMine: 'O teu campeonato', cupOf: n => `Campeonato de ${n}`, cupFriends: 'Campeonato entre amigos', cupEnds: d => `Acaba no domingo, ${d}.`, cupOver: 'Acabou.', cupWon: (n, p) => `Acabou! Em primeiro lugar: ${n}, com ${p} pontos.`,
      waiting: n => `À espera de resposta: ${n}`, until: d => `Até ${d}`, cupMade: 'Campeonato criado. Convida os teus amigos!', inCup: 'Entraste no campeonato!', leaveCup: 'Sair do campeonato', leftCup: 'Saíste do campeonato.',
      nickNone: 'Não há nenhum jogador com essa alcunha.', nickSelf: 'Essa é a tua alcunha.', invRefused: 'Esse jogador não quer receber este convite.', invTwice: 'Esse jogador já está na lista ou já foi convidado.',
      invOver: 'Esse convite ou campeonato já não está disponível.', invFull: 'Chegaste ao máximo: 100 amigos e 20 jogadores em cada campeonato.', invMany: 'Já fizeste muitos convites ou campeonatos hoje. Tenta amanhã.',
    },
    en: {
      helloGo: 'Continue',
      loginOff: 'Google sign-in is not available yet. Try again later.',
      loginFile: 'The game is open as a file, and Google can only return to a web or local address. To sign in, close this page and open the game by double-clicking ferramentas/jogar_no_mac.command.',
      loginCancelled: 'You did not sign in with Google. You can try again.',
      loginAgain: 'The sign-in expired. Sign in with Google again.',
      loginWait: 'Continue on the Google page…',
      loginDone: p => 'Google account linked. Welcome back!' + (p ? ` Your record: ${p}.` : ''), loginNoKeep: 'Google account linked, but your progress has not arrived yet. Check your Internet connection and open the ranking again in a moment.',
      nickGone: 'You did not play for more than 4 weeks and your nickname was released. Choose the same one, if it is still available, or another. Your friends and badges are still in your account.',
      linkNote: 'Link your Google account so you keep your nickname, level, and badges if you uninstall the game.',
      inMoment: 'less than 1 minute',
      see: 'View',
      cupOwn: 'You already created a championship that is still running. You can create another when it ends, or if you leave it.',
      cupGuest: 'You are already in a championship as a guest. You can only accept another when it ends, or if you leave it.',
      cupNameBad: 'The name must have 3 to 24 letters or numbers, with no more than 4 numbers and no offensive words.',
      lessonDrag: 'Drag the piece to line up 5 of a color', lessonTurn: 'Tap the piece to rotate it', lessonDrop: 'Now drag it into the line', lessonDone: 'You know how to play!', recordIs: p => `Record ${p}`,
      news_1170: 'What’s new: a new piece always fits as long as there is a free space, and the game only ends when the board is full, with one help per game. There is a record for each board and level, harder levels are worth more points, the game opens straight into your current game, and the board has no ads.',
      news_1150: 'What’s new: in this test version, all 4 boards, the songs, and hero mode are open, and the ranking closes every day.',
      news_1140: 'What’s new: hero mode, where you rescue Octávio before time runs out, and a new icon.',
      news_180: 'What’s new: the octagon is now the main board and more of a challenge, and the square now changes in phases, with gray obstacles and exploding pieces to save and use whenever you like.',
      sNews: v => `What’s new in version ${v}`, sFree: 'Your nickname was released', sFriend: n => `Friend invitation from ${n}`, sCup: n => `Championship invitation from ${n}`, sAccepted: 'Friend invitation accepted', sCupOver: 'Championship over',
      sHidden: 'Your nickname was reported', sRound: 'Round result', sLink: 'Link your Google account', sServer: 'Message from Octalinha', msgNew: 'unread', msgRead: 'read',
      phase: n => `Phase ${n}`, taskLines: (a, b) => `Lines ${a}/${b}`, taskForm: 'Shape', mutation: n => `Mutation! Phase ${n}`, bombWon: 'Exploding piece saved!', bombFull: 'One already saved', bombDrag: 'Drag it onto the board', formDone: 'Shape complete!',
      news_170: 'What’s new: a profile with your summary, ten more pieces of music, and 17 seasonal outfits, all year round, for playing every day of a round.',
      lapRule: n => (n === 1 ? 'To earn a seasonal outfit, complete one day of play within its dates. During the test, each round lasts only 1 day. After the launch, it will last 7 days, and you will need to play on all of them.' : `To earn a seasonal outfit, play every day of a round (${n} days) within its dates.`),
      prizeRound: (name, n) => (n === 1 ? `You completed today’s round and Octávio earned the "${name}" outfit. During the test, each round lasts only 1 day. After the launch, it will last 7 days, and you will need to play on all of them.` : `You played every day of this round and Octávio earned the "${name}" outfit.`),
      lapOn: (n, all, d) => `Outfit for this round: you have played ${n} of ${all} ${all === 1 ? 'day' : 'days'}. It ends on ${d}. Doctor’s notes do not count.`, lapLost: d => `You missed a day in this round, so it no longer gives an outfit. The next one starts on ${d}.`, lapNone: 'There is no seasonal outfit left to earn right now.',
      profileGuest: 'Player without a nickname', proLevel: 'Level', proRound: 'This round', proLast: 'Previous round', proStreak: 'Days in a row', proBest: 'Best streak', proRecord: 'Record',
      placeOf: (p, n, pts) => `#${p}${n ? ` of ${n}` : ''}, ${pts} points`, lastPlace: (p, n) => `#${p} on level ${n}`, ofMax: (n, all) => `${n} of ${all}`,
      profile: 'Profile', profileNone: 'You are not in the ranking yet. Join to see your level and places here.', profileJoin: 'Join the ranking', proDays: 'Days played and prizes', sickNote: 'The doctor’s note keeps your days in a row, but you lose this round’s seasonal outfit.',
      news_160: 'What’s new: when the board is almost empty, new octagons come in, harder boards give more points, and you can also open notifications from the menu.',
      restock: 'More octagons!', boardHard: (n, of) => `Difficulty ${n} of ${of}` + (n > 1 ? ': lines are harder to make, so they are worth more points' : ''), newsNew: n => `${n} new`, newsZero: 'None',
      newsNone: 'You have no notifications. Invitations, results, and game news appear here.', newsRule: 'Tap a message to read it. When you close this box, only the ones you have read are deleted. Invitations stay in Friends until you answer them.',
      news_150: 'What’s new: a ranking with 10 levels, championships with friends, four boards, outfits for Octávio, and classical music.',
      inDays: d => `${d} days`, inHours: (h, m) => (h ? `${h} h ${m} min` : `${m} min`), hudCloses: x => `Closes: ${x}`, newsCount: n => (n === 1 ? '1 new notification' : `${n} new notifications`), nowFriend: n => `${n} accepted your invitation. You are now friends!`,
      roundResult: (p, a, n) => `The round closed. You finished in place ${p} on level ${a} and ${n > a ? `moved up to ${n === OCTEN ? 'OcTEN' : `level ${n}`}!` : n < a ? `moved down to level ${n}.` : 'stay on the same level.'}`,
      heroSaved: 'Octávio is safe!', heroNext: 'Next rescue', heroSavedText: (n, next) => `${n === 1 ? 'First rescue of this run.' : `${n} rescues in a row.`} Up next: ${next}.`,
      heroFled: 'Octávio barely got away!', heroFledText: (left, n) => `He squirted ink and escaped without a scratch. You were ${left === 1 ? '1 point' : `${left} points`} short. You made ${n === 1 ? '1 rescue' : `${n} rescues`} in this run.`,
      heroBest: n => `Record: ${n} ${n === 1 ? 'rescue' : 'rescues'}`, heroNewBest: n => `New record: ${n}!`, heroAgain: 'Try again', 
      heroMore: n => `Watch an ad and get ${n} more seconds`, 
      heroInvite: 'Rescue Octávio before time runs out', heroResume: 'Continue the rescue', heroLeave: 'Leave hero mode', heroGoal: n => `Score ${n} points!`, heroHud: n => `Goal: ${n}`,
      heroSwap: n => `New pieces: −${n} s`, heroBonus: n => `+${n} s`, heroWord: 'Safe!', heroAlert: (name, n, s) => `Octávio is in danger: ${name}. Score ${n} points in ${s} seconds.`,
      d_moreia: 'Moray eel', d_rede: 'Fishing net', d_pedra: 'Rock', d_tubarao: 'Shark', dTimes: n => (n === 0 ? 'Not beaten yet' : n === 1 ? 'Beaten once' : `Beaten ${n} times`),
      heroTotal: (n, need) => (n >= need ? `You have rescued Octávio ${n} times.` : `You have rescued Octávio ${n} of ${need} times. At ${need}, he gets the hero outfit.`),
      o_heroi: 'Hero', needRescues: n => `${n} rescues`, prizeRescues: (name, n) => `With ${n} rescues, Octávio earned the "${name}" outfit.`,
      daily: 'Octávio’s Challenge', journey: 'Journey', dailyLeave: 'Leave the challenge', journeyLeave: 'Leave the journey', dailyResume: 'Continue the challenge', journeyResume: 'Continue the journey', movesLeft: n => (n === 1 ? '1 move' : `${n} moves`),
      dailyRule: n => `A new challenge every day: the same board and the same pieces for everyone. You have ${n} moves to score as many points as you can.`, dailyPlay: 'Play today’s challenge', dailyRepeat: 'Play again', dailyNew: 'New today',
      dailySum: (n, s) => `This month: ${n === 1 ? '1 challenge' : `${n} challenges`} and ${s === 1 ? '1 star' : `${s} stars`}.`, dayResult: (p, s) => `${p} points, ${s === 1 ? '1 star' : `${s} stars`}`, nColors: n => `${n} colors`, nStars: n => (n === 1 ? '1 star' : `${n} stars`), starAt: (n, p) => `${'★'.repeat(n)} at ${p}`,
      dailyDone: 'Challenge complete!', dailyEnd: 'Challenge over', dailyPoints: p => `You scored ${p} points.`, dailyBest: 'Your best result for this day!', dailyKept: p => `Your best is still ${p}.`, dailyMore: n => `You were ${n} short of the next star.`, dailyCal: 'See the calendar',
      journeyLevel: n => `Journey: level ${n}`, playLevel: n => `Play level ${n}`, inMoves: n => `${n} moves`, journeySum: (n, all, s) => `${n} of ${all} levels complete, ${s === 1 ? '1 star' : `${s} stars`}.`, journeyAt: (n, all) => `Level ${n} of ${all}`, journeyAll: 'Complete!',
      journeyWon: 'Level complete!', journeyWonText: (n, left) => (left ? `You finished level ${n} with ${left === 1 ? '1 move' : `${left} moves`} to spare.` : `You finished level ${n} on your very last move!`), journeyEnd: 'You finished the Journey!', journeyEndText: 'Octávio thanks you for your company through all 50 levels. You can replay any of them to earn more stars.',
      journeyLost: 'So close!', journeyLostText: w => `You ran out of moves. Still to do: ${w}.`, journeyFull: w => `The board filled up. Still to do: ${w}.`, journeyNext: 'Next level', journeyMap: 'See the map',
      g_linhas: n => `${n === 1 ? '1 line' : `${n} lines`}`, g_diagonais: n => (n === 1 ? '1 diagonal' : `${n} diagonals`), g_longas: n => `${n}× line of 6`, g_cor: n => `×${n}`, g_pedras: n => `×${n}`, g_forma: n => `×${n}`, goalOk: '✓',
      w_linhas: n => (n === 1 ? 'make 1 line' : `make ${n} lines`), w_diagonais: n => (n === 1 ? 'make 1 diagonal line' : `make ${n} diagonal lines`), w_longas: n => (n === 1 ? 'make 1 line of 6 or more' : `make ${n} lines of 6 or more`), w_cor: (n, c) => `clear ${n} ${c} ${n === 1 ? 'octagon' : 'octagons'}`,
      w_pedras: n => (n === 1 ? 'break 1 stone, with a line that touches it' : `break ${n} stones, with lines that touch them`), w_forma: n => (n === 1 ? 'make the shape shown once, in a single color' : `make the shape shown ${n} times, in a single color`),
      c_1: 'red', c_2: 'yellow', c_3: 'blue', c_4: 'green', c_5: 'purple', c_6: 'orange', c_7: 'turquoise', c_8: 'pink',
      share: 'Share', shareRecord: 'Share your record', shareSaved: 'Picture downloaded', shareFail: 'Could not share', shareDare: 'Can you do better?', recordOf: 'New record', shareDaily: (p, d) => `I scored ${p} points in Octávio’s Challenge for ${d}, in Octalinha. Can you do better?`, shareBest: p => `New record in Octalinha: ${p} points. Can you do better?`,
      sKeep: 'Save your progress', keepDone: 'Progress saved to your account.', keepOff: 'Turned off. The copy in your account was deleted.',
      news_1184: 'What’s new: Octávio’s outfits are now earned by playing, in this test version too. The seasonal one takes 10 minutes of play on a day within its dates; see Menu > Prizes. Your highest record shows right away in the menu and in your profile, even after you reinstall the game and sign in with the same Google account, if your progress is saved to your account.',
      news_1180: 'What’s new: Octávio’s Challenge, the same for everyone and new every day, the Journey, with 50 levels and goals, and pictures to share your results. Everything can be played offline, your streak only ends after 3 moves without a line, there is a dark look, and you can save your progress to your account in Menu > Ranking.',
      stuckFree: 'Octávio clears a line of your choice, with no ad. You keep your points.', heroMoreFree: n => `${n} more seconds, no ad`, offlineHud: 'Offline: no ranking', offlineHudClub: 'Offline: counts later',
      ledClub: 'PLAY WITH NO ADS|CLUB-ONLY OUTFITS|SUPPORT THE DEVELOPER', adClub: 'Octávio’s Club: exclusive outfits, a ranking badge, and no ads',
      clubDone: 'Purchase complete. Thank you!', clubPending: 'Your payment is waiting for confirmation. Everything opens as soon as Google Play accepts it.', clubFail: 'The purchase was not completed. If Google Play charged you, tap "Already purchased: restore".', clubNotOwned: 'There is no active purchase on this device’s Google Play account.', onceBuy: 'Remove ads', oncePrice: p => `Remove ads: ${p}`,
      ad: 'Advertisement', points: 'Points', record: 'RECORD', newRecord: 'RECORD!',
      ledTips: 'A NEW PIECE ALWAYS FITS|A NEW CHALLENGE EVERY DAY|DIAGONALS ARE WORTH MORE|4 BOARDS, 17 SONGS|7 IN A ROW CLEAR THE COLOR|HERO MODE: RESCUE OCTÁVIO',
      level: n => `Level ${n}`, levelNote: (n, c) => `Level ${n}: ${c} colors` + (n > 1 ? '. Lines are worth more points' : ''), levelLabel: (n, c) => `Level ${n}, ${c} colors`,
      live: p => `${p} points`, resume: 'Continue', resumeWith: p => `Continue with ${p} points`, play: 'Play', newGame: 'Start a new game',
      tide: 'High tide!', wave: 'Wave!', triple: 'Triple!', double: 'Double!', diagonal: 'Diagonal!', streak: n => `Streak ×${n}`, freed: 'Line cleared!', levelUp: n => `Level ${n}!`,
      overTitle: 'Game over', stuckTitle: 'The board is full',
      overText: p => `The board filled up again. You scored ${p} points. Octávio already has another board ready for you!`,
      stuckAd: 'Octávio can clear a line of your choice if you watch an ad to the end. You keep your points.',
      
      
      
      clubOnly: 'Club', freeNow: 'Clear a line', 
      
      
      
      anual: 'Yearly', mensal: 'Monthly', anualPrice: p => `Yearly: ${p}`, mensalPrice: p => `Monthly: ${p}`, anualNote: 'Charged once a year, renews automatically', mensalNote: 'Charged every month, renews automatically',
      trialThen: (n, d, p) => `${n} days free. On ${d} you are charged ${p}, and it renews automatically`,
      clubSoon: 'Support is not available in your country yet.', clubApp: 'You can support the game in the Android app, installed from Google Play.', clubNone: 'Google Play is not responding. Check your connection and try again later.', 
      
      o_astronauta: 'Astronaut', o_mergulhador: 'Diver', o_magico: 'Magician',
      adLoading: 'Loading the ad…', adLeft: s => `${s} s left`,
      offerText: (p, n, c) => `You scored ${p} points on level ${n}. Level ${n + 1} adds one more color, making ${c}, and lines are worth more points. You keep your board and your points.`,
      goUp: n => `Go up to level ${n}`, stay: n => `Stay on level ${n}`,
      board_quadrado: 'Mutant square: phases with obstacles', board_octogono: 'Octagon, the main and largest board', board_trevo: 'Clover, with a hole in the middle', board_ampulheta: 'Hourglass, narrow in the middle',
      dayDone: 'Day complete!', days: n => (n === 1 ? '1 day in a row' : `${n} days in a row`), noStreak: 'Start your streak today',
      todayLeft: (m, n) => `Today: ${m} of ${n} minutes`, todayDone: 'Today already counts!',
      certText: (n, max, d, need) => `You have ${n} of ${max}. ${n >= max ? 'You cannot hold any more.' : `The next one takes ${need} days of play: you have ${d}.`} Each one excuses a day without playing, so you keep your streak.`,
      newCert: 'You also earned a doctor’s note!',
      sickText: (n, s, have) => `You missed ${n === 1 ? '1 day' : `${n} days`} and your streak is ${s}. You can excuse it with ${n === 1 ? '1 doctor’s note' : `${n} doctor’s notes`} (you have ${have}).`,
      o_natal: 'Santa Claus', o_anonovo: 'New Year', o_carnaval: 'Carnival', o_pascoa: 'Easter', o_inverno: 'Winter', o_namorados: 'Valentine’s Day', o_aviador: 'March Aviator', o_primavera: 'Spring', o_abelha: 'May Bee', o_arraial: 'June Festivals', o_gelado: 'Summer Ice Cream', o_escola: 'Back to School', o_outono: 'Fall', o_magusto: 'Chestnut Season', o_chuva: 'Rainy Days', o_praia: 'Beach', o_halloween: 'Halloween', o_marinheiro: 'Sailor', o_pirata: 'Pirate', o_coroa: 'King of the seas',
      needDays: n => `${n} days in a row`, needSeason: (a, b) => `${a} to ${b}`, wearing: 'Wearing', tapToWear: 'Tap to wear', wearHint: 'Tap an outfit you have earned to put it on or take it off.',
      prizeText: (name, n) => `With ${n} days in a row, Octávio earned the "${name}" outfit.`,
      rankOff: 'Join', loading: 'Loading…', rankNet: 'The ranking is not available right now. Check your connection and try again later.',
      nickInvalid: 'Use 3 to 16 letters or numbers, with no more than 4 numbers.', nickBad: 'That nickname is not allowed. Choose another one.', nickTaken: 'That nickname is taken. Choose another one. If it was yours, you signed in with a different Google account: tap "Use another Google account" and pick the one you had before.', rankFull: 'There are no places left today. Try again tomorrow.',
      rankLevel: (n, all, l) => `League ${l}, ${n === OCTEN ? 'OcTEN, ' : ''}level ${n} of ${all}`, rankShort: n => (n === OCTEN ? 'OcTEN' : `Level ${n}`), rankLast: (p, n) => `Last round: place ${p} on level ${n}.`,
      rankEnds: (x, d) => `Round closes in: ${x}\nPoints count until the end of ${d}.`, rankClosing: (h, x, p) => `This round is over. Levels change at ${h}, in ${x}.\nYour points from today (${p}) already count for the next one.`,
      rankMove: (up, down) => { const w = [up && (up === 1 ? 'the top player moves up' : `the top ${up} move up`), down && (down === 1 ? 'the last one moves down' : `the last ${down} move down`)].filter(Boolean).join(' and '); return w && `With the current players, ${w}.`; },
      b_fundador: 'Founder: playing since the tests', b_mensal: 'Monthly Super Supporter', b_anual: 'Yearly Super Supporter', 
      
      
      rankAway: 'You are out of the ranking because you have not played for 4 weeks. You return when you score points.', rankBanned: 'You were removed from the ranking for points that are not possible by playing. If you think this is a mistake, write to us from the support page.',
      nickHidden: 'Your nickname was reported and other players cannot see it. You can leave and join with another one.', someone: 'Player', report: n => `Report ${n}`, reported: 'Report sent.',
      left: 'You left the ranking. Your data was deleted.',
      myNick: n => `Your nickname: ${n}. Tell your friends to use it to invite you.`, invite: 'Invite', invites: n => (n === 1 ? '1 invitation' : `${n} invitations`), friendCount: n => (n === 1 ? '1 friend' : `${n} friends`),
      theirNick: 'Nickname', inviteNick: 'Nickname of the player to invite', invited: 'Invitation sent.', nowFriends: 'You are now friends!', refused: 'Invitation declined.', removed: 'Removed from the list.', sent: 'Waiting for an answer',
      friendLevel: (n, l) => `${n === OCTEN ? 'OcTEN' : `Level ${n}`}, league ${l}`, friendAway: 'Has not played for over 4 weeks', askFriend: n => `${n} wants to add you as a friend`, askCup: (n, c, d) => `${n} invites you to ${c ? `the championship "${c}"` : 'a championship'}, until ${d}`,
      m_todas: 'Classics, in turn', m_fantasia: 'Chopin: Fantaisie-Impromptu', m_figaro: 'Mozart: The Marriage of Figaro', m_gota: 'Chopin: "Raindrop" Prelude', m_anitra: 'Grieg: Anitra’s Dance', m_minuto: 'Chopin: Minute Waltz', m_andante: 'Schubert: Andante, Sonata D. 664', m_montanha: 'Grieg: In the Hall of the Mountain King', m_postumo: 'Chopin: Nocturne in C-sharp Minor', m_cotovia: 'Haydn: "The Lark" Quartet', m_allegretto: 'Brahms: Allegretto, Symphony No. 3', m_noturno: 'Chopin: Nocturne Op. 9 No. 2', m_valsa: 'Chopin: Waltz Op. 64 No. 2', m_preludio: 'Bach: Prelude in C Major', m_aria: 'Bach: Goldberg Variations, Aria', m_manha: 'Grieg: Morning Mood (Peer Gynt)', m_sinfonia: 'Mozart: Symphony No. 40', m_octalinha: 'Octalinha theme',
      rankHud: p => `Ranking: ${p}`,
      rankCount: n => (n === 1 ? '1 player on this level' : `${n} players on this level`),
      accept: 'Accept', refuse: 'Decline', tapAgain: 'Confirm', removeFriend: n => `Stop being friends with ${n}`, cancelInvite: n => `Cancel the invitation to ${n}`,
      cupMine: 'Your championship', cupOf: n => `${n}’s championship`, cupFriends: 'Friends’ championship', cupEnds: d => `Ends on Sunday, ${d}.`, cupOver: 'It is over.', cupWon: (n, p) => `It is over! In first place: ${n}, with ${p} points.`,
      waiting: n => `Waiting for an answer: ${n}`, until: d => `Until ${d}`, cupMade: 'Championship created. Invite your friends!', inCup: 'You joined the championship!', leaveCup: 'Leave the championship', leftCup: 'You left the championship.',
      nickNone: 'There is no player with that nickname.', nickSelf: 'That is your own nickname.', invRefused: 'That player does not want to receive this invitation.', invTwice: 'That player is already on the list or has already been invited.',
      invOver: 'That invitation or championship is no longer available.', invFull: 'You reached the limit: 100 friends and 20 players in each championship.', invMany: 'You have sent too many invitations or created too many championships today. Try again tomorrow.',
      // textos fixos do index.html
      club1: 'Three exclusive outfits for Octávio', club2: 'A badge next to your nickname in the ranking', club3: 'No ads: no ad spaces, and no videos for help', club4: 'Points you score offline also count for the ranking, if you reconnect before the round closes',
      clubFree: 'The whole game is free: all 4 boards, the challenges, the Journey, hero mode, and all 17 songs.', onceT: 'No ads, forever', onceText: 'A single purchase, no subscription. Ad spaces disappear, and help is given without a video. It stays in your Google Play account and comes back if you change devices.', onceIn: 'You have no ads. Thank you!',
      monthlyT: 'Super Supporter', clubLead: 'As a Super Supporter, you join Octávio’s Club and get:', clubOwned: 'Already purchased: restore', noAds: 'Play with no ads',
      clubTerms: 'Super Supporter is a subscription, charged by Google Play until you cancel, which you can do at any time. The benefits last while you support the game. The game may end one day, always with notice.',
      dark: 'Dark look', moving: 'Animations', toMenu: 'Back to the menu', journeyFullName: 'Octávio’s Journey', dailyNoteLong: 'You can play any day of this month, as often as you like: your best result is kept. Only your first try today counts for the ranking.',
      keepOn: 'Save progress to my account', keepNote: 'You can save your progress to your account: records, days in a row, doctor’s notes, outfits, hero mode, challenges, and Journey. If you change devices or uninstall the game, everything comes back when you sign in with the same Google account. Turn on the option below.',
      todayNote: 'Only the time you are actually playing counts, online or offline.',
      test8: 'Play for at least 10 minutes a day, 14 days in a row, and after the launch you play with no ads, forever. When you reach your 10 minutes for the day, the game itself shows the message "Day complete!".',
      perk8: 'Once you have played your 10 minutes for the day, the game itself shows the message "Day complete!". A day played offline also counts if you open the game online within the next 3 days.',
      helloNote: 'With an account, you get the ranking and your progress back on another device. You can sign in later in Menu > Ranking. We do not keep your name or email.',
      googleNote: 'Used only to recognize you if you uninstall the game or change devices: your nickname, level, points, badges, and game progress (records, days in a row, outfits, challenges, and Journey) come back. We do not keep your name or email, and we have no access to your Gmail.',
      leave1: 'On all your devices, you will lose your nickname, level, points, friends, championships, and the copy of your progress saved in your account. This cannot be undone.',
      leave3: 'Your current game, records, outfits, day streak, challenges, and Journey stay on this device. After you leave, someone else can sign in with their own Google account.',
      rank2: 'By joining, you agree that we store a code that represents your Google account, your nickname, your points, moves, and play time for each day, your level, and your game progress (records, days in a row, outfits, challenges, and Journey), and that players on your level see your nickname, badges, and points. Other players can invite you by nickname; only those you accept as friends see your level. You can leave and delete everything whenever you like. The game works the same without the ranking.',
      
      
      clubT: 'Support the developer', 
      clubFair: 'Supporting gives no extra points: every line is worth the same for everyone.', 
      clubIn: 'You are a Super Supporter. Thank you!', clubManage: 'Manage or cancel on Google Play', clubClose: 'Close',
      
      
      board: 'Game board', menu: 'Menu', freeHint: 'Tap the line you want to clear', row: 'Horizontal', col: 'Vertical',
      moreT: 'More', moreNote: 'Level, board, friends, help, and options', lastHelp: 'This is the only help in this game: when the board fills up again, the game ends.',
      pickLevel: 'Choose a level', help: 'How to play', options: 'Options', sound: 'Sounds', music: 'Music', track: 'Which music', vibration: 'Vibration',
      offers: 'Suggest moving up a level', stats: 'Send anonymous statistics', statsNote: 'Only used to improve the game. No personal information.',
      adPrivacy: 'Ad choices', age: 'For ages 16 and up', privacy: 'Privacy',
      help1: 'Drag a piece from the top into an empty space. Tap it to rotate it.',
      help2: 'Make lines of 5 or more of the same color: horizontal, vertical, or diagonal.',
      hero: 'Hero mode', heroAlbum: 'Dangers beaten',
      consentT: 'Will you help improve the game?',
      consent1: 'The statistics are only used to understand and improve the game: level, board, points, moves, playing time, and ads shown.',
      consent2: 'They are anonymous. We do not collect your name, email, location, or any other personal information. They are only sent if you accept.',
      yes: 'Accept', no: 'Do not accept', consentNote: 'You can change this in the menu options.', more: 'Learn more',
      offerT: 'Want one more color?', offerNote: 'If you stay, we will not ask again. You can turn this back on in the menu.',
      pickBoard: 'Choose a board', prizes: 'Prizes', ranking: 'Ranking', back: 'Back', todayLabel: 'Playing time today', 
      certs: 'Doctor’s notes', wardrobe: 'Octávio’s outfits', prizeT: 'You won a prize!', wearNow: 'Dress Octávio', keepPrize: 'Save for later',
      leave: 'Leave and delete my data', leaveT: 'Delete your ranking account?', leave2: 'You will also lose your badges (★, ◆, or ♛).',
      leaveNo: 'Cancel', leaveYes: 'Yes, delete everything and leave',
      helloT: 'Welcome to Octalinha!',
      test1: 'Thank you for taking part in the test! Your help matters a lot in getting the game ready for everyone.', test2: 'How to get the ★ founder star',
      
      test3: 'During the test, link your Google account and choose a nickname to join the ranking.', test4: 'Do not use "Leave and delete my data": you would lose your account and the star.',
      test5: 'After the launch, update the game and play one game while connected to the Internet, with the same Google account.', test6: 'The star appears next to your nickname. Anyone who joins after the launch can no longer earn it.', test7: 'You are already in the ranking: step 1 is done.',
      perkT: 'Play every day of the test', perk1: 'Play for at least 10 minutes a day, 14 days in a row, during the test and with this account. After the launch, you play with no ads, forever.',
      perk5: 'Help that normally requires a video will be given without one.', perk6: 'You still need to choose a nickname. Days only count from then on.', helloGo2: 'Continue',
      
      perk7: 'In Menu > Prizes you can see how many minutes you have played today. If you miss a day, the count starts over. If you use "Leave and delete my data", you lose the days and this benefit.',
      helloNo: 'Play without an account', helpMore: 'Full help, with pictures',
      sickT: 'Use a doctor’s note?', sickYes: 'Use it and keep my streak', sickNo: 'Do not use it and start over',
      
      
      google: 'Continue with Google', 
      otherAccount: 'Use another Google account', linkText: 'Link your Google account so you keep your nickname, level, and badges if you uninstall the game.', newsT: 'Notifications',
      cupName: 'Name (optional)', nickKeep: 'Each nickname belongs to one player only. If you do not play for 4 weeks, even because you uninstalled the game, your nickname is deleted and someone else can use it. If you come back and it is already taken, you choose another one. Founders keep theirs.',
      rank1: 'The points you score while connected to the Internet count for a ranking played in rounds, with 10 levels that open as more players join. Everyone starts on level 1. At the end of each round, the top players move up and the last ones move down. Level 10 is called OcTEN and has only 10 places.',
      nick: 'Choose your nickname', nickNote: '3 to 16 letters or numbers. Do not use your real name.',
      
      join: 'Accept and join', rankNote: 'Each round you can move up or down one level at most, and everyone starts again from zero. ★ founder, ◆ monthly Super Supporter, ♛ yearly Super Supporter. Use the flag to report an offensive nickname.',
      friends: 'Friends', friendsT: 'Friends and championships', friendNeed: 'Invite friends by nickname, see which level they are on, and play championships of your own. First you need a nickname, which you create when you join the ranking.',
      friendGo: 'Create my nickname', invitesT: 'Invitations for you', friendNone: 'You have no friends here yet. Ask for their nicknames and invite them.',
      cupsT: 'Championships', cupNote: 'Everyone in the same table, without levels. Everyone starts from zero when they join. You can be in two at a time: one you create and one you are invited to.', cupNew: 'New championship', cupCreate: 'Create',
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
  const date = d => new Date(d + 'T12:00Z').toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const time = d => new Date(d).toLocaleTimeString(LOCALE[lang], { hour: '2-digit', minute: '2-digit' }); // hora do aparelho
  /** Mês e ano de um dia, e as iniciais dos dias da semana (0 = segunda). */
  const month = d => { const s = new Date(d + 'T12:00Z').toLocaleDateString(LOCALE[lang], { month: 'long', year: 'numeric', timeZone: 'UTC' }); return s[0].toUpperCase() + s.slice(1); };
  const weekday = i => new Date(Date.UTC(2024, 0, 1 + i, 12)).toLocaleDateString(LOCALE[lang], { weekday: 'narrow', timeZone: 'UTC' });
  g.OL.i18n = { t, set, date, time, month, weekday, lang: () => lang, num: n => n.toLocaleString(LOCALE[lang]), /** Segundos em m:ss. */ clock: s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`,
    slogan: camp => (lang === 'en' && camp.sloganEn) || camp.slogan, video: camp => (lang === 'en' && camp.videoUrlEn) || camp.videoUrl };
})(typeof window !== 'undefined' ? window : globalThis);
