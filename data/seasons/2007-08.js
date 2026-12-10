CFC.addSeason({
  id: "2007-08",
  label: "2007/08",
  managers: [
    { name: "José Mourinho", period: "Jul 2007 – 20 Sep 2007" },
    { name: "Avram Grant", period: "20 Sep 2007 – May 2008" },
  ],
  formationBy: "Avram Grant",
  formation: "4-3-3",
  competition: "Premier League",
  league: { pos: 2, of: 20, p: 38, w: 25, d: 10, l: 3, gf: 65, ga: 26, pts: 85 },
  cups: [
    { name: "Champions League", result: "Runners-up (lost to Man Utd on penalties)" },
    { name: "League Cup", result: "Runners-up (lost 2–1 to Tottenham)" },
    { name: "FA Cup", result: "Quarter-finals (lost 1–0 to Barnsley)" },
    { name: "Community Shield", result: "Lost on penalties to Man Utd" },
  ],
  trophies: [],
  topScorer: { p: "lampard", goals: 20 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Mourinho left by mutual consent in September after a 1–1 draw with Rosenborg; Avram Grant replaced him.",
    "Chelsea's first Champions League final, lost on penalties to Man Utd in Moscow.",
    "Nicolas Anelka (£15m from Bolton) arrived in January.",
  ],
  lineup: {
    GK: [
      { p: "cech", no: 1, apps: 40, gls: 0 },
      { p: "cudicini", no: 23, apps: 19, gls: 0 },
      { p: "hilario", no: 40, apps: 6, gls: 0 },
    ],
    RB: [
      { p: "belletti", no: 35, apps: 38, gls: 2, joined: { type: "signed", from: "Barcelona", fee: "£5.5m", date: "23 Aug 2007" } },
      { p: "ferreira", no: 20, apps: 28, gls: 0 },
      { p: "johnson-g", no: 2, apps: 3, gls: 0, left: { type: "sold", to: "Portsmouth", fee: "£4m", date: "31 Aug 2007" } },
    ],
    RCB: [
      { p: "carvalho", no: 6, apps: 38, gls: 1 },
      { p: "alex", no: 33, apps: 39, gls: 3 },
      { p: "ben-haim", no: 22, apps: 23, gls: 0 },
    ],
    LCB: [{ p: "terry", no: 26, apps: 37, gls: 1, captain: true }],
    LB: [
      { p: "cole-a", no: 3, apps: 41, gls: 1 },
      { p: "bridge", no: 18, apps: 22, gls: 0 },
    ],
    DM: [
      { p: "makelele", no: 4, apps: 34, gls: 0 },
      { p: "mikel", no: 12, apps: 39, gls: 0 },
      { p: "diarra-l", no: 19, apps: 1, gls: 0, left: { type: "sold", to: "Arsenal", fee: "£2m", date: "31 Aug 2007" } },
    ],
    RCM: [
      { p: "essien", no: 5, apps: 46, gls: 6 },
      { p: "ballack", no: 13, apps: 30, gls: 9 },
      { p: "sidwell", no: 9, apps: 25, gls: 1 },
    ],
    LCM: [{ p: "lampard", no: 8, apps: 40, gls: 20 }],
    RW: [
      { p: "cole-j", no: 10, apps: 55, gls: 10 },
      { p: "wright-phillips", no: 24, apps: 41, gls: 4 },
    ],
    LW: [
      { p: "kalou", no: 21, apps: 48, gls: 11 },
      { p: "malouda", no: 15, apps: 38, gls: 4 },
      { p: "sinclair-s", no: 17, apps: 7, gls: 1 },
    ],
    ST: [
      { p: "drogba", no: 11, apps: 32, gls: 15 },
      { p: "anelka", no: 39, apps: 24, gls: 2, joined: { type: "signed", from: "Bolton Wanderers", fee: "£15m", date: "11 Jan 2008" } },
      { p: "shevchenko", no: 7, apps: 25, gls: 8 },
      { p: "pizarro", no: 14, apps: 32, gls: 2 },
    ],
  },
});
