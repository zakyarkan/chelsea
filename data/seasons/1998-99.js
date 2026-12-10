CFC.addSeason({
  id: "1998-99",
  label: "1998/99",
  managers: [{ name: "Gianluca Vialli", period: "Jul 1998 – May 1999", note: "player-manager" }],
  formationBy: "Gianluca Vialli",
  formation: "4-4-2",
  competition: "Premier League",
  league: { pos: 3, of: 20, p: 38, w: 20, d: 15, l: 3, gf: 57, ga: 30, pts: 75 },
  cups: [
    { name: "UEFA Super Cup", result: "Winners (1–0 v Real Madrid)" },
    { name: "Cup Winners' Cup", result: "Semi-finals (lost to Mallorca)" },
    { name: "FA Cup", result: "Quarter-finals (replay, Man Utd)" },
    { name: "League Cup", result: "Quarter-finals (Wimbledon)" },
  ],
  trophies: ["UEFA Super Cup"],
  topScorer: { p: "zola", goals: 15 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Only three league defeats all season, yet Chelsea finished third in a tight title race.",
    "Marcel Desailly (from AC Milan) and Albert Ferrer (from Barcelona) arrived; Casiraghi cost a club-record £5.4m.",
  ],
  lineup: {
    GK: [
      { p: "de-goey", no: 1, apps: 49, gls: 0 },
      { p: "kharine", no: 23, apps: 5, gls: 0 },
      { p: "hitchcock", no: 13, apps: 3, gls: 0 },
    ],
    RB: [
      { p: "ferrer", no: 17, apps: 41, gls: 0 },
      { p: "lambourde", no: 21, apps: 25, gls: 1 },
    ],
    RCB: [
      { p: "desailly", no: 6, apps: 45, gls: 1 },
      { p: "duberry", no: 12, apps: 33, gls: 0 },
      { p: "terry", no: 26, apps: 7, gls: 0 },
    ],
    LCB: [
      { p: "leboeuf", no: 5, apps: 46, gls: 7 },
      { p: "myers", no: 18, apps: 4, gls: 0 },
      { p: "percassi", no: 30, apps: 1, gls: 0 },
    ],
    LB: [
      { p: "le-saux", no: 14, apps: 46, gls: 0 },
      { p: "clement", no: 29, apps: 2, gls: 0 },
      { p: "harley", no: 27, apps: 1, gls: 0 },
    ],
    RM: [
      { p: "petrescu", no: 2, apps: 45, gls: 4 },
      { p: "goldbaek", no: 7, apps: 31, gls: 5, joined: { type: "signed", from: "FC Copenhagen", fee: "£330k", date: "9 Nov 1998" } },
      { p: "laudrup", no: 7, apps: 11, gls: 1, left: { type: "sold", to: "FC Copenhagen", date: "6 Nov 1998" } },
    ],
    RCM: [
      { p: "di-matteo", no: 16, apps: 46, gls: 3 },
      { p: "poyet", no: 8, apps: 38, gls: 14 },
    ],
    LCM: [
      { p: "wise", no: 11, apps: 37, gls: 2, captain: true },
      { p: "morris-j", no: 28, apps: 27, gls: 1 },
      { p: "newton", no: 24, apps: 9, gls: 0 },
    ],
    LM: [{ p: "babayaro", no: 3, apps: 44, gls: 4 }],
    LS: [
      { p: "zola", no: 25, apps: 49, gls: 15 },
      { p: "vialli", no: 9, apps: 20, gls: 10 },
      { p: "forssell", no: 32, apps: 13, gls: 3 },
    ],
    RS: [
      { p: "flo", no: 19, apps: 45, gls: 13 },
      { p: "casiraghi", no: 10, apps: 15, gls: 1 },
      { p: "nicholls", no: 22, apps: 16, gls: 0 },
    ],
  },
});
