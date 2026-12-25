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
      loginOff: 'O login com Google ainda não está disponível. Tenta mais tarde.',
      loginFile: 'O login com Google não funciona com o jogo aberto como ficheiro. Abre-o por um endereço http.',
      loginCancelled: 'Não entraste com a conta Google. Podes tentar outra vez.',
      loginAgain: 'O login expirou. Entra outra vez com a conta Google.',
      loginWait: 'Continua na página da Google…',
      loginDone: 'Conta Google ligada. Bem-vindo de volta!',
      nickGone: 'Estiveste mais de 4 semanas sem jogar e a tua alcunha ficou livre. Escolhe a mesma, se ainda estiver disponível, ou outra. Os amigos e os símbolos continuam na tua conta.',
      linkNote: 'Liga a tua conta Google para não perderes a alcunha, o nível e os símbolos se desinstalares o jogo.',
      inMoment: 'menos de 1 minuto',
      see: 'Ver',
      cupOwn: 'Já criaste um campeonato que está a decorrer. Podes criar outro quando acabar, ou se saíres dele.',
      cupGuest: 'Já estás num campeonato como convidado. Só podes aceitar outro quando esse acabar, ou se saíres dele.',
      cupNameBad: 'O nome deve ter 3 a 24 letras ou números, com 4 números no máximo, e sem palavras ofensivas.',
      news_150: 'Novidades: ranking com 10 níveis, campeonatos entre amigos, quatro tabuleiros, roupas para o Octávio e música clássica.',
      inDays: d => `${d} dias`, inHours: (h, m) => (h ? `${h} h ${m} min` : `${m} min`), hudCloses: x => `Fecho: ${x}`, newsCount: n => (n === 1 ? '1 notificação nova' : `${n} notificações novas`), nowFriend: n => `${n} aceitou o teu convite. Já são amigos!`,
      roundResult: (p, a, n) => `A ronda fechou. Ficaste em ${p}.º lugar no nível ${a} e ${n > a ? `subiste para o ${n === OCTEN ? 'OcTEN' : `nível ${n}`}!` : n < a ? `desceste para o nível ${n}.` : 'continuas no mesmo nível.'}`,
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
      board_quadrado: 'Quadrado, 8x8', board_octogono: 'Octógono, o maior', board_trevo: 'Trevo, com um buraco no meio', board_ampulheta: 'Ampulheta, estreita no meio',
      dayDone: 'Dia completo!', days: n => (n === 1 ? '1 dia seguido' : `${n} dias seguidos`), noStreak: 'Começa hoje a tua sequência',
      todayLeft: (m, n) => `Hoje: ${m} de ${n} minutos`, todayDone: 'O dia de hoje já conta!',
      certText: (n, max, d, need) => `Tens ${n} de ${max}. ${n >= max ? 'Não cabem mais.' : `O próximo chega com ${need} dias de jogo: já tens ${d}.`} Cada um justifica um dia sem jogar, para não perderes a sequência.`,
      newCert: 'Ganhaste também um atestado médico!',
      sickText: (n, s, have) => `Faltaste ${n === 1 ? '1 dia' : `${n} dias`} e tens uma sequência de ${s}. Podes justificar com ${n === 1 ? '1 atestado' : `${n} atestados`} (tens ${have}).`,
      o_natal: 'Pai Natal', o_anonovo: 'Ano Novo', o_carnaval: 'Carnaval', o_pascoa: 'Páscoa', o_praia: 'Praia', o_halloween: 'Halloween', o_marinheiro: 'Marinheiro', o_pirata: 'Pirata', o_coroa: 'Rei dos mares',
      needDays: n => `${n} dias seguidos`, needSeason: (n, a, b) => `${n} dias seguidos, de ${a} a ${b}`, wearing: 'Vestida', tapToWear: 'Toca para vestir', wearHint: 'Toca numa roupa ganha para vestir ou tirar.',
      prizeText: (name, n) => `Com ${n} dias seguidos, o Octávio ganhou a roupa "${name}".`,
      rankOff: 'Entrar', loading: 'A carregar…', rankNet: 'O ranking não está disponível agora. Verifica a ligação e tenta mais tarde.',
      nickInvalid: 'Usa 3 a 16 letras ou números, com 4 números no máximo.', nickBad: 'Essa alcunha não é permitida. Escolhe outra.', nickTaken: 'Essa alcunha já existe. Escolhe outra.', rankFull: 'Hoje já não há lugares. Tenta amanhã.',
      rankLevel: (n, all, l) => `Liga ${l}, ${n === OCTEN ? 'OcTEN, ' : ''}nível ${n} de ${all}`, rankShort: n => (n === OCTEN ? 'OcTEN' : `Nível ${n}`), rankLast: (p, n) => `Na ronda anterior: ${p}.º lugar no nível ${n}.`,
      rankEnds: (x, d) => `Fecho da ronda: ${x}\nContam os pontos feitos até ao fim do dia ${d}.`, rankClosing: (h, x, p) => `Esta ronda acabou. Os níveis mudam às ${h}, daqui a ${x}.\nOs teus pontos de hoje (${p}) já contam para a seguinte.`,
      rankMove: (up, down) => { const w = [up && (up === 1 ? 'sobe o 1.º' : `sobem os ${up} primeiros`), down && (down === 1 ? 'desce o último' : `descem os ${down} últimos`)].filter(Boolean).join(' e '); return w && `Com os jogadores de agora, ${w}.`; },
      b_fundador: 'Fundador: joga desde os testes', b_mensal: 'Assinante mensal', b_anual: 'Assinante anual', offlineHud: 'Offline: não conta',
      leaveBadge: 'Toca outra vez: apaga tudo e perdes os símbolos', rankAway: 'Estás fora do ranking por não jogares há 4 semanas. Voltas quando fizeres pontos.',
      nickHidden: 'A tua alcunha foi denunciada e os outros jogadores não a veem. Podes sair e entrar com outra.', someone: 'Jogador', report: n => `Denunciar ${n}`, reported: 'Denúncia enviada.',
      leave: 'Sair e apagar os meus dados', leaveSure: 'Toca outra vez para apagar tudo', left: 'Saíste do ranking. Os teus dados foram apagados.',
      myNick: n => `A tua alcunha: ${n}. Diz aos teus amigos para te convidarem por ela.`, invite: 'Convidar', invites: n => (n === 1 ? '1 convite' : `${n} convites`), friendCount: n => (n === 1 ? '1 amigo' : `${n} amigos`),
      theirNick: 'Alcunha', inviteNick: 'Alcunha de quem queres convidar', invited: 'Convite enviado.', nowFriends: 'Já são amigos!', refused: 'Convite recusado.', removed: 'Retirado da lista.', sent: 'À espera de resposta',
      friendLevel: (n, l) => `${n === OCTEN ? 'OcTEN' : `Nível ${n}`} da liga ${l}`, friendAway: 'Sem jogar há mais de 4 semanas', askFriend: n => `${n} quer juntar-te aos amigos`, askCup: (n, c, d) => `${n} convida-te para ${c ? `o campeonato "${c}"` : 'um campeonato'}, até ${d}`,
      m_todas: 'Clássicas, à vez', m_luar: 'Beethoven: Sonata ao Luar', m_noturno: 'Chopin: Noturno op. 9 n.º 2', m_valsa: 'Chopin: Valsa op. 64 n.º 2', m_preludio: 'Bach: Prelúdio em dó maior', m_aria: 'Bach: Ária das Variações Goldberg', m_manha: 'Grieg: Manhã (Peer Gynt)', m_sinfonia: 'Mozart: Sinfonia n.º 40', m_octalinha: 'Tema da Octalinha',
      rankHud: p => `Ranking: ${p}`,
      rankCount: n => (n === 1 ? '1 jogador neste nível' : `${n} jogadores neste nível`),
      accept: 'Aceitar', refuse: 'Recusar', tapAgain: 'Confirmar', removeFriend: n => `Deixar de ser amigo de ${n}`, cancelInvite: n => `Cancelar o convite a ${n}`,
      cupMine: 'O teu campeonato', cupOf: n => `Campeonato de ${n}`, cupFriends: 'Campeonato entre amigos', cupEnds: d => `Acaba no domingo, ${d}.`, cupOver: 'Acabou.', cupWon: (n, p) => `Acabou! Em primeiro lugar: ${n}, com ${p} pontos.`,
      waiting: n => `À espera de resposta: ${n}`, until: d => `Até ${d}`, cupMade: 'Campeonato criado. Convida os teus amigos!', inCup: 'Entraste no campeonato!', leaveCup: 'Sair do campeonato', leftCup: 'Saíste do campeonato.',
      nickNone: 'Não há nenhum jogador com essa alcunha.', nickSelf: 'Essa é a tua alcunha.', invRefused: 'Esse jogador não quer receber este convite.', invTwice: 'Esse jogador já está na lista ou já foi convidado.',
      invOver: 'Esse convite ou campeonato já não está disponível.', invFull: 'Chegaste ao máximo: 100 amigos e 20 jogadores em cada campeonato.',
    },
    en: {
      loginOff: 'Google sign-in is not available yet. Try again later.',
      loginFile: 'Google sign-in does not work when the game is opened as a file. Open it from an http address.',
      loginCancelled: 'You did not sign in with Google. You can try again.',
      loginAgain: 'The sign-in expired. Sign in with Google again.',
      loginWait: 'Continue on the Google page…',
      loginDone: 'Google account linked. Welcome back!',
      nickGone: 'You did not play for more than 4 weeks and your nickname was released. Choose the same one, if it is still available, or another. Your friends and badges are still in your account.',
      linkNote: 'Link your Google account so you keep your nickname, level, and badges if you uninstall the game.',
      inMoment: 'less than 1 minute',
      see: 'View',
      cupOwn: 'You already created a championship that is still running. You can create another when it ends, or if you leave it.',
      cupGuest: 'You are already in a championship as a guest. You can only accept another when it ends, or if you leave it.',
      cupNameBad: 'The name must have 3 to 24 letters or numbers, with no more than 4 numbers and no offensive words.',
      news_150: 'What’s new: a ranking with 10 levels, championships with friends, four boards, outfits for Octávio, and classical music.',
      inDays: d => `${d} days`, inHours: (h, m) => (h ? `${h} h ${m} min` : `${m} min`), hudCloses: x => `Closes: ${x}`, newsCount: n => (n === 1 ? '1 new notification' : `${n} new notifications`), nowFriend: n => `${n} accepted your invitation. You are now friends!`,
      roundResult: (p, a, n) => `The round closed. You finished in place ${p} on level ${a} and ${n > a ? `moved up to ${n === OCTEN ? 'OcTEN' : `level ${n}`}!` : n < a ? `moved down to level ${n}.` : 'stay on the same level.'}`,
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
      board_quadrado: 'Square, 8x8', board_octogono: 'Octagon, the largest', board_trevo: 'Clover, with a hole in the middle', board_ampulheta: 'Hourglass, narrow in the middle',
      dayDone: 'Day complete!', days: n => (n === 1 ? '1 day in a row' : `${n} days in a row`), noStreak: 'Start your streak today',
      todayLeft: (m, n) => `Today: ${m} of ${n} minutes`, todayDone: 'Today already counts!',
      certText: (n, max, d, need) => `You have ${n} of ${max}. ${n >= max ? 'You cannot hold any more.' : `The next one takes ${need} days of play: you have ${d}.`} Each one excuses a day without playing, so you keep your streak.`,
      newCert: 'You also earned a doctor’s note!',
      sickText: (n, s, have) => `You missed ${n === 1 ? '1 day' : `${n} days`} and your streak is ${s}. You can excuse it with ${n === 1 ? '1 doctor’s note' : `${n} doctor’s notes`} (you have ${have}).`,
      o_natal: 'Santa Claus', o_anonovo: 'New Year', o_carnaval: 'Carnival', o_pascoa: 'Easter', o_praia: 'Beach', o_halloween: 'Halloween', o_marinheiro: 'Sailor', o_pirata: 'Pirate', o_coroa: 'King of the seas',
      needDays: n => `${n} days in a row`, needSeason: (n, a, b) => `${n} days in a row, ${a} to ${b}`, wearing: 'Wearing', tapToWear: 'Tap to wear', wearHint: 'Tap an outfit you have earned to put it on or take it off.',
      prizeText: (name, n) => `With ${n} days in a row, Octávio earned the "${name}" outfit.`,
      rankOff: 'Join', loading: 'Loading…', rankNet: 'The ranking is not available right now. Check your connection and try again later.',
      nickInvalid: 'Use 3 to 16 letters or numbers, with no more than 4 numbers.', nickBad: 'That nickname is not allowed. Choose another one.', nickTaken: 'That nickname is taken. Choose another one.', rankFull: 'There are no places left today. Try again tomorrow.',
      rankLevel: (n, all, l) => `League ${l}, ${n === OCTEN ? 'OcTEN, ' : ''}level ${n} of ${all}`, rankShort: n => (n === OCTEN ? 'OcTEN' : `Level ${n}`), rankLast: (p, n) => `Last round: place ${p} on level ${n}.`,
      rankEnds: (x, d) => `Round closes in: ${x}\nPoints count until the end of ${d}.`, rankClosing: (h, x, p) => `This round is over. Levels change at ${h}, in ${x}.\nYour points from today (${p}) already count for the next one.`,
      rankMove: (up, down) => { const w = [up && (up === 1 ? 'the top player moves up' : `the top ${up} move up`), down && (down === 1 ? 'the last one moves down' : `the last ${down} move down`)].filter(Boolean).join(' and '); return w && `With the current players, ${w}.`; },
      b_fundador: 'Founder: playing since the tests', b_mensal: 'Monthly subscriber', b_anual: 'Yearly subscriber', offlineHud: 'Offline: not counting',
      leaveBadge: 'Tap again: deletes everything, badges included', rankAway: 'You are out of the ranking because you have not played for 4 weeks. You return when you score points.',
      nickHidden: 'Your nickname was reported and other players cannot see it. You can leave and join with another one.', someone: 'Player', report: n => `Report ${n}`, reported: 'Report sent.',
      leave: 'Leave and delete my data', leaveSure: 'Tap again to delete everything', left: 'You left the ranking. Your data was deleted.',
      myNick: n => `Your nickname: ${n}. Tell your friends to use it to invite you.`, invite: 'Invite', invites: n => (n === 1 ? '1 invitation' : `${n} invitations`), friendCount: n => (n === 1 ? '1 friend' : `${n} friends`),
      theirNick: 'Nickname', inviteNick: 'Nickname of the player to invite', invited: 'Invitation sent.', nowFriends: 'You are now friends!', refused: 'Invitation declined.', removed: 'Removed from the list.', sent: 'Waiting for an answer',
      friendLevel: (n, l) => `${n === OCTEN ? 'OcTEN' : `Level ${n}`}, league ${l}`, friendAway: 'Has not played for over 4 weeks', askFriend: n => `${n} wants to add you as a friend`, askCup: (n, c, d) => `${n} invites you to ${c ? `the championship "${c}"` : 'a championship'}, until ${d}`,
      m_todas: 'Classics, in turn', m_luar: 'Beethoven: Moonlight Sonata', m_noturno: 'Chopin: Nocturne Op. 9 No. 2', m_valsa: 'Chopin: Waltz Op. 64 No. 2', m_preludio: 'Bach: Prelude in C Major', m_aria: 'Bach: Goldberg Variations, Aria', m_manha: 'Grieg: Morning Mood (Peer Gynt)', m_sinfonia: 'Mozart: Symphony No. 40', m_octalinha: 'Octalinha theme',
      rankHud: p => `Ranking: ${p}`,
      rankCount: n => (n === 1 ? '1 player on this level' : `${n} players on this level`),
      accept: 'Accept', refuse: 'Decline', tapAgain: 'Confirm', removeFriend: n => `Stop being friends with ${n}`, cancelInvite: n => `Cancel the invitation to ${n}`,
      cupMine: 'Your championship', cupOf: n => `${n}’s championship`, cupFriends: 'Friends’ championship', cupEnds: d => `Ends on Sunday, ${d}.`, cupOver: 'It is over.', cupWon: (n, p) => `It is over! In first place: ${n}, with ${p} points.`,
      waiting: n => `Waiting for an answer: ${n}`, until: d => `Until ${d}`, cupMade: 'Championship created. Invite your friends!', inCup: 'You joined the championship!', leaveCup: 'Leave the championship', leftCup: 'You left the championship.',
      nickNone: 'There is no player with that nickname.', nickSelf: 'That is your own nickname.', invRefused: 'That player does not want to receive this invitation.', invTwice: 'That player is already on the list or has already been invited.',
      invOver: 'That invitation or championship is no longer available.', invFull: 'You reached the limit: 100 friends and 20 players in each championship.',
      // textos fixos do index.html
      board: 'Game board', menu: 'Menu', freeHint: 'Tap the line you want to clear', row: 'Horizontal', col: 'Vertical',
      pickLevel: 'Choose a level', help: 'How to play', options: 'Options', sound: 'Sounds', music: 'Music', track: 'Which music', vibration: 'Vibration',
      offers: 'Suggest moving up a level', stats: 'Send anonymous statistics', statsNote: 'Only used to improve the game. No personal information.',
      adPrivacy: 'Ad choices', age: 'For ages 16 and up', privacy: 'Privacy',
      help1: 'Drag a piece from the top into an empty space. Tap it to rotate it.',
      help2: 'Make lines of 5 of the same color: horizontal, vertical, or diagonal. Diagonals are worth a little more.',
      help3: 'With 6 in a line, those of the same color touching it go too. With 7, every one of that color goes.',
      help4: 'If no piece fits, an optional ad clears a line. The 3rd time you run out of moves, the game ends.',
      consentT: 'Will you help improve the game?',
      consent1: 'The statistics are only used to understand and improve the game: level, board, points, moves, playing time, and ads shown.',
      consent2: 'They are anonymous. We do not collect your name, email, location, or any other personal information. They are only sent if you accept.',
      yes: 'Accept', no: 'Do not accept', consentNote: 'You can change this in the menu options.', more: 'Learn more',
      offerT: 'Want one more color?', offerNote: 'If you stay, we will not ask again. You can turn this back on in the menu.',
      pickBoard: 'Choose a board', prizes: 'Prizes', ranking: 'Ranking', back: 'Back', todayLabel: 'Playing time today', todayNote: 'Only the time you are actually playing, connected to the Internet, counts.',
      certs: 'Doctor’s notes', wardrobe: 'Octávio’s outfits', prizeT: 'You won a prize!', wearNow: 'Dress Octávio', keepPrize: 'Save for later',
      sickT: 'Use a doctor’s note?', sickYes: 'Use it and keep my streak', sickNo: 'Do not use it and start over',
      offlineT: 'You are offline', offline1: 'You can play, but until you are connected none of this counts:', offline2: 'points for the ranking and for championships with friends', offline3: 'today’s playing time, days in a row, and prizes',
      offline4: 'What you do now is not added later either. Counting starts again when the connection returns.', offlineOk: 'Got it, play anyway',
      google: 'Continue with Google', googleNote: 'Used only to recognize you if you uninstall the game or change devices: your nickname, level, points, and badges come back. We do not keep your name or email, and we have no access to your Gmail.',
      otherAccount: 'Use another Google account', linkText: 'Link your Google account so you keep your nickname, level, and badges if you uninstall the game.', newsT: 'Notifications',
      cupName: 'Name (optional)', nickKeep: 'Each nickname belongs to one player only. If you do not play for 4 weeks, even because you uninstalled the game, your nickname is deleted and someone else can use it. If you come back and it is already taken, you choose another one. Founders keep theirs.',
      rank1: 'The points you score while connected to the Internet count for a ranking played in rounds, with 10 levels that open as more players join. Everyone starts on level 1. At the end of each round, the top players move up and the last ones move down. Level 10 is called OcTEN and has only 10 places.',
      nick: 'Choose your nickname', nickNote: '3 to 16 letters or numbers. Do not use your real name.',
      rank2: 'By joining, you agree that we store a code that represents your Google account, your nickname, your points for each day, and your level, and that players on your level see your nickname, badges, and points. Other players can invite you by nickname; only those you accept as friends see your level. You can leave and delete everything whenever you like. The game works the same without the ranking.',
      join: 'Accept and join', rankNote: 'Each round you can move up or down one level at most, and everyone starts again from zero. ★ founder, ◆ monthly subscriber, ♛ yearly subscriber. Use the flag to report an offensive nickname.',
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
  g.OL.i18n = { t, set, date, time, lang: () => lang, num: n => n.toLocaleString(LOCALE[lang]),
    slogan: camp => (lang === 'en' && camp.sloganEn) || camp.slogan, video: camp => (lang === 'en' && camp.videoUrlEn) || camp.videoUrl };
})(typeof window !== 'undefined' ? window : globalThis);
