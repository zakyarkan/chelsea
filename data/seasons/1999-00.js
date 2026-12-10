CFC.addSeason({
  id: "1999-00",
  label: "1999/00",
  managers: [{ name: "Gianluca Vialli", period: "Jul 1999 – May 2000" }],
  formationBy: "Gianluca Vialli",
  formation: "4-4-2",
  competition: "Premier League",
  league: { pos: 5, of: 20, p: 38, w: 18, d: 11, l: 9, gf: 53, ga: 34, pts: 65 },
  cups: [
    { name: "Champions League", result: "Quarter-finals (lost 6–4 agg. to Barcelona)" },
    { name: "FA Cup", result: "Winners (1–0 v Aston Villa)" },
    { name: "League Cup", result: "Third round" },
  ],
  trophies: ["FA Cup"],
  topScorer: { p: "flo", goals: 19 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Chelsea's first Champions League campaign, ending in the quarter-finals against Barcelona.",
    "Won the last FA Cup final at the old Wembley; Di Matteo scored the only goal.",
    "Chris Sutton cost £10m from Blackburn but scored just once in the league.",
  ],
  lineup: {
    GK: [
      { p: "de-goey", no: 1, apps: 59, gls: 0 },
      { p: "cudicini", no: 23, apps: 3, gls: 0, joined: { type: "loan", from: "Castel di Sangro" } },
    ],
    RB: [
      { p: "ferrer", no: 17, apps: 41, gls: 1 },
      { p: "melchiot", no: 15, apps: 6, gls: 0 },
    ],
    RCB: [
      { p: "desailly", no: 6, apps: 43, gls: 1 },
      { p: "thome", no: 30, apps: 21, gls: 0, joined: { type: "signed", from: "Sheffield Wednesday", fee: "£2.5m", date: "23 Dec 1999" } },
      { p: "terry", no: 26, apps: 9, gls: 1 },
    ],
    LCB: [
      { p: "leboeuf", no: 5, apps: 46, gls: 4 },
      { p: "lambourde", no: 21, apps: 21, gls: 2 },
      { p: "hogh", no: 4, apps: 17, gls: 0 },
      { p: "clement", no: 29, apps: 1, gls: 0 },
      { p: "percassi", no: 33, apps: 1, gls: 0 },
    ],
    LB: [
      { p: "babayaro", no: 3, apps: 41, gls: 2 },
      { p: "harley", no: 34, apps: 26, gls: 2 },
      { p: "le-saux", no: 14, apps: 13, gls: 0 },
    ],
    RM: [
      { p: "petrescu", no: 2, apps: 47, gls: 5 },
      { p: "ambrosetti", no: 18, apps: 23, gls: 1 },
      { p: "wolleaston", no: 28, apps: 2, gls: 0 },
    ],
    RCM: [
      { p: "poyet", no: 8, apps: 53, gls: 18 },
      { p: "morris-j", no: 20, apps: 46, gls: 4 },
      { p: "goldbaek", no: 12, apps: 9, gls: 0, left: { type: "sold", to: "Fulham", fee: "£650k", date: "15 Jan 2000" } },
    ],
    LCM: [
      { p: "deschamps", no: 7, apps: 47, gls: 1 },
      { p: "di-matteo", no: 16, apps: 31, gls: 4 },
      { p: "dalla-bona", no: 24, apps: 3, gls: 0 },
    ],
    LM: [{ p: "wise", no: 11, apps: 50, gls: 10, captain: true }],
    LS: [
      { p: "zola", no: 25, apps: 53, gls: 8 },
      { p: "weah", no: 31, apps: 15, gls: 5, joined: { type: "loan", from: "AC Milan", until: "end of season", date: "11 Jan 2000" } },
      { p: "forssell", no: 32, apps: 2, gls: 0 },
    ],
    RS: [
      { p: "flo", no: 19, apps: 57, gls: 19 },
      { p: "sutton", no: 9, apps: 39, gls: 3 },
      { p: "nicholls", no: 22, apps: 2, gls: 0 },
    ],
  },
});
