CFC.addSeason({
  id: "1997-98",
  label: "1997/98",
  managers: [
    { name: "Ruud Gullit", period: "Jul 1997 – 12 Feb 1998", note: "player-manager" },
    { name: "Gianluca Vialli", period: "12 Feb 1998 – May 1998", note: "player-manager" },
  ],
  formationBy: "Ruud Gullit",
  formation: "4-4-2",
  competition: "Premier League",
  league: { pos: 4, of: 20, p: 38, w: 20, d: 3, l: 15, gf: 71, ga: 43, pts: 63 },
  cups: [
    { name: "Cup Winners' Cup", result: "Winners (1–0 v VfB Stuttgart)" },
    { name: "League Cup", result: "Winners (2–0 v Middlesbrough)" },
    { name: "FA Cup", result: "Third round (lost 5–3 to Man Utd)" },
    { name: "Charity Shield", result: "Lost on penalties to Man Utd" },
  ],
  trophies: ["Cup Winners' Cup", "League Cup"],
  topScorer: { p: "vialli", goals: 19 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Gullit was sacked in February with Chelsea second in the league; Vialli took over as player-manager.",
    "Vialli won the League Cup and the Cup Winners' Cup within three months; Zola scored the winner in Stockholm.",
  ],
  lineup: {
    GK: [
      { p: "de-goey", no: 1, apps: 43, gls: 0 },
      { p: "kharine", no: 23, apps: 10, gls: 0 },
      { p: "hitchcock", no: 13, apps: 2, gls: 0 },
    ],
    RB: [
      { p: "clarke-s", no: 6, apps: 41, gls: 1 },
      { p: "lambourde", no: 7, apps: 13, gls: 0 },
    ],
    RCB: [
      { p: "duberry", no: 12, apps: 33, gls: 0 },
      { p: "sinclair", no: 20, apps: 33, gls: 3 },
      { p: "charvet", no: 26, apps: 13, gls: 2, joined: { type: "loan", from: "Cannes", until: "end of season" } },
    ],
    LCB: [
      { p: "leboeuf", no: 5, apps: 47, gls: 6 },
      { p: "myers", no: 18, apps: 17, gls: 0 },
      { p: "lee-d", no: 15, apps: 3, gls: 0 },
    ],
    LB: [
      { p: "le-saux", no: 14, apps: 34, gls: 3, joined: { type: "signed", from: "Blackburn Rovers", fee: "£7m", date: "8 Aug 1997" } },
      { p: "granville", no: 17, apps: 21, gls: 1 },
      { p: "harley", no: 35, apps: 3, gls: 0 },
    ],
    RM: [
      { p: "petrescu", no: 2, apps: 43, gls: 8 },
      { p: "nicholls", no: 22, apps: 24, gls: 3 },
      { p: "hampshire", no: 32, apps: 1, gls: 0 },
    ],
    RCM: [
      { p: "di-matteo", no: 16, apps: 44, gls: 10 },
      { p: "newton", no: 24, apps: 29, gls: 0 },
      { p: "gullit", no: 4, apps: 10, gls: 0 },
    ],
    LCM: [
      { p: "wise", no: 11, apps: 40, gls: 3, captain: true },
      { p: "poyet", no: 8, apps: 19, gls: 5 },
      { p: "morris-j", no: 28, apps: 16, gls: 2 },
    ],
    LM: [
      { p: "babayaro", no: 3, apps: 13, gls: 0 },
      { p: "hughes-p", no: 21, apps: 10, gls: 0 },
      { p: "crittenden", no: 34, apps: 3, gls: 0 },
    ],
    LS: [
      { p: "zola", no: 25, apps: 41, gls: 12 },
      { p: "vialli", no: 9, apps: 34, gls: 19 },
    ],
    RS: [
      { p: "hughes-m", no: 10, apps: 40, gls: 13 },
      { p: "flo", no: 19, apps: 44, gls: 15 },
    ],
  },
});
