CFC.addSeason({
  id: "2009-10",
  label: "2009/10",
  managers: [{ name: "Carlo Ancelotti", period: "Jul 2009 – May 2010" }],
  formationBy: "Carlo Ancelotti",
  formation: "4-3-1-2",
  competition: "Premier League",
  league: { pos: 1, of: 20, p: 38, w: 27, d: 5, l: 6, gf: 103, ga: 32, pts: 86 },
  cups: [
    { name: "FA Cup", result: "Winners (1–0 v Portsmouth)" },
    { name: "Community Shield", result: "Winners (v Man Utd, penalties)" },
    { name: "Champions League", result: "Round of 16 (Inter, 3–1 agg.)" },
    { name: "League Cup", result: "Quarter-finals (Blackburn, penalties)" },
  ],
  trophies: ["Premier League", "FA Cup", "Community Shield"],
  topScorer: { p: "drogba", goals: 37 },
  statsNote: "Appearances include substitute appearances, all competitions. Order within a position: most starts first.",
  notes: [
    "Ancelotti's first season brought Chelsea's first league and FA Cup double.",
    "103 league goals – a Premier League record at the time and the first top-flight century since 1962/63.",
    "Drogba won the Golden Boot with 29 league goals.",
  ],
  lineup: {
    GK: [
      { p: "cech", no: 1, apps: 43, gls: 0 },
      { p: "hilario", no: 40, apps: 11, gls: 0 },
      { p: "turnbull", no: 22, apps: 5, gls: 0 },
    ],
    RB: [
      { p: "ivanovic", no: 2, apps: 41, gls: 1 },
      { p: "ferreira", no: 19, apps: 20, gls: 1 },
      { p: "belletti", no: 35, apps: 22, gls: 0 },
      { p: "bosingwa", no: 17, apps: 9, gls: 0 },
    ],
    RCB: [
      { p: "carvalho", no: 6, apps: 29, gls: 1 },
      { p: "alex", no: 33, apps: 25, gls: 1 },
      { p: "bruma", no: 43, apps: 3, gls: 0 },
    ],
    LCB: [
      { p: "terry", no: 26, apps: 52, gls: 3, captain: true },
      { p: "hutchinson", no: 41, apps: 3, gls: 0 },
    ],
    LB: [
      { p: "cole-a", no: 3, apps: 35, gls: 4 },
      { p: "zhirkov", no: 18, apps: 27, gls: 0 },
      { p: "van-aanholt", back: true, no: 52, apps: 2, gls: 0, left: { type: "loan", to: "Coventry City, then Newcastle United", date: "Aug 2009", until: "28 Feb 2010" } },
    ],
    DM: [
      { p: "mikel", no: 12, apps: 35, gls: 0 },
      { p: "essien", no: 5, apps: 22, gls: 4 },
      { p: "matic", no: 24, apps: 3, gls: 0, joined: { type: "signed", from: "MFK Košice", fee: "£1.5m", date: "18 Aug 2009" } },
    ],
    RCM: [
      { p: "ballack", no: 13, apps: 45, gls: 5 },
      { p: "deco", no: 20, apps: 28, gls: 3 },
    ],
    LCM: [
      { p: "malouda", no: 15, apps: 51, gls: 15 },
      { p: "cole-j", no: 10, apps: 39, gls: 2 },
      { p: "kakuta", no: 44, apps: 4, gls: 0 },
    ],
    CAM: [{ p: "lampard", no: 8, apps: 51, gls: 27 }],
    LS: [
      { p: "anelka", no: 39, apps: 45, gls: 15 },
      { p: "kalou", no: 21, apps: 37, gls: 12 },
      { p: "sturridge", no: 23, apps: 20, gls: 5 },
    ],
    RS: [
      { p: "drogba", no: 11, apps: 44, gls: 37 },
      { p: "borini", no: 45, apps: 8, gls: 0 },
      { p: "shevchenko", no: 7, apps: 1, gls: 0, left: { type: "free", to: "Dynamo Kyiv", date: "28 Aug 2009" } },
    ],
  },
});
